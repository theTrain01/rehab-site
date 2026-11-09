package handlers

import (
	"net/http"
	"strings"
	"time"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type FaqHandler struct {
	DB *gorm.DB
}

// PublicList — возвращает категории с вопросами (только опубликованные)
func (h *FaqHandler) PublicList(c echo.Context) error {
	var categories []models.FaqCategory
	if err := h.DB.Order("sort_order ASC").Find(&categories).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}

	result := make([]map[string]interface{}, 0)
	for _, cat := range categories {
		var items []models.FaqItem
		h.DB.Where("category_id = ? AND published = ?", cat.ID, true).
			Order("sort_order ASC").Find(&items)
		if len(items) > 0 {
			result = append(result, map[string]interface{}{
				"id":    cat.ID,
				"slug":  cat.Slug,
				"title": cat.Title,
				"items": items,
			})
		}
	}
	return c.JSON(http.StatusOK, result)
}

// ---------- Категории ----------

func (h *FaqHandler) CategoriesList(c echo.Context) error {
	var cats []models.FaqCategory
	if err := h.DB.Order("sort_order ASC").Find(&cats).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, cats)
}

func (h *FaqHandler) CategoryCreate(c echo.Context) error {
	var cat models.FaqCategory
	if err := c.Bind(&cat); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if cat.Title == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Название обязательно"})
	}

	// Автоматически генерируем slug, если не задан
	if cat.Slug == "" {
		cat.Slug = slugifyRussian(cat.Title)
		// Проверка уникальности
		var count int64
		h.DB.Model(&models.FaqCategory{}).Where("slug = ?", cat.Slug).Count(&count)
		if count > 0 {
			cat.Slug = cat.Slug + "-" + time.Now().Format("150405")
		}
	}

	if err := h.DB.Create(&cat).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, cat)
}

// Вспомогательная функция: транслитерация русского в латиницу
func slugifyRussian(text string) string {
	translit := map[rune]string{
		'а': "a", 'б': "b", 'в': "v", 'г': "g", 'д': "d", 'е': "e", 'ё': "yo",
		'ж': "zh", 'з': "z", 'и': "i", 'й': "y", 'к': "k", 'л': "l", 'м': "m",
		'н': "n", 'о': "o", 'п': "p", 'р': "r", 'с': "s", 'т': "t", 'у': "u",
		'ф': "f", 'х': "kh", 'ц': "ts", 'ч': "ch", 'ш': "sh", 'щ': "shch",
		'ъ': "", 'ы': "y", 'ь': "", 'э': "e", 'ю': "yu", 'я': "ya",
	}

	var result strings.Builder
	for _, r := range strings.ToLower(text) {
		if val, ok := translit[r]; ok {
			result.WriteString(val)
		} else if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			result.WriteRune(r)
		} else if r == ' ' || r == '-' {
			result.WriteRune('-')
		}
	}

	slug := result.String()
	// Убираем двойные дефисы и обрезаем по краям
	for strings.Contains(slug, "--") {
		slug = strings.ReplaceAll(slug, "--", "-")
	}
	return strings.Trim(slug, "-")
}

func (h *FaqHandler) CategoryUpdate(c echo.Context) error {
	id := c.Param("id")
	var cat models.FaqCategory
	if err := h.DB.First(&cat, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Категория не найдена"})
	}
	var payload models.FaqCategory
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	cat.Slug = payload.Slug
	cat.Title = payload.Title
	cat.SortOrder = payload.SortOrder
	h.DB.Save(&cat)
	return c.JSON(http.StatusOK, cat)
}

func (h *FaqHandler) CategoryDelete(c echo.Context) error {
	id := c.Param("id")
	var cat models.FaqCategory
	if err := h.DB.First(&cat, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Категория не найдена"})
	}
	// Удаляем и все вопросы этой категории
	h.DB.Where("category_id = ?", cat.ID).Delete(&models.FaqItem{})
	h.DB.Delete(&cat)
	return c.JSON(http.StatusOK, map[string]string{"message": "Категория удалена"})
}

// ---------- Вопросы ----------

func (h *FaqHandler) ItemsList(c echo.Context) error {
	var items []models.FaqItem
	if err := h.DB.Order("category_id ASC, sort_order ASC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

func (h *FaqHandler) ItemCreate(c echo.Context) error {
	var item models.FaqItem
	if err := c.Bind(&item); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if item.CategoryID == 0 || item.Question == "" || item.Answer == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Категория, вопрос и ответ обязательны"})
	}
	if err := h.DB.Create(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, item)
}

func (h *FaqHandler) ItemUpdate(c echo.Context) error {
	id := c.Param("id")
	var item models.FaqItem
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Вопрос не найден"})
	}
	var payload models.FaqItem
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	item.CategoryID = payload.CategoryID
	item.Question = payload.Question
	item.Answer = payload.Answer
	item.SortOrder = payload.SortOrder
	item.Published = payload.Published
	h.DB.Save(&item)
	return c.JSON(http.StatusOK, item)
}

func (h *FaqHandler) ItemDelete(c echo.Context) error {
	id := c.Param("id")
	var item models.FaqItem
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Вопрос не найден"})
	}
	h.DB.Delete(&item)
	return c.JSON(http.StatusOK, map[string]string{"message": "Вопрос удалён"})
}
