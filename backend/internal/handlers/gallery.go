package handlers

import (
	"net/http"
	"strings"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type GalleryHandler struct {
	DB *gorm.DB
}

// PublicList — публичный список категорий с фото (только с фото)
func (h *GalleryHandler) PublicList(c echo.Context) error {
	var categories []models.GalleryCategory
	if err := h.DB.Order("sort_order ASC").Find(&categories).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}

	result := make([]map[string]interface{}, 0)
	for _, cat := range categories {
		var items []models.GalleryItem
		h.DB.Where("category_id = ?", cat.ID).Order("sort_order ASC").Find(&items)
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

func (h *GalleryHandler) CategoriesList(c echo.Context) error {
	var cats []models.GalleryCategory
	if err := h.DB.Order("sort_order ASC").Find(&cats).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, cats)
}

func (h *GalleryHandler) CategoryCreate(c echo.Context) error {
	var cat models.GalleryCategory
	if err := c.Bind(&cat); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if cat.Title == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Название обязательно"})
	}
	if cat.Slug == "" {
		cat.Slug = slugify(cat.Title)
	}
	if err := h.DB.Create(&cat).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, cat)
}

func (h *GalleryHandler) CategoryUpdate(c echo.Context) error {
	id := c.Param("id")
	var cat models.GalleryCategory
	if err := h.DB.First(&cat, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Категория не найдена"})
	}
	var payload models.GalleryCategory
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	cat.Title = payload.Title
	cat.Slug = payload.Slug
	cat.SortOrder = payload.SortOrder
	h.DB.Save(&cat)
	return c.JSON(http.StatusOK, cat)
}

func (h *GalleryHandler) CategoryDelete(c echo.Context) error {
	id := c.Param("id")
	var cat models.GalleryCategory
	if err := h.DB.First(&cat, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Категория не найдена"})
	}
	h.DB.Where("category_id = ?", cat.ID).Delete(&models.GalleryItem{})
	h.DB.Delete(&cat)
	return c.JSON(http.StatusOK, map[string]string{"message": "Категория удалена"})
}

// ---------- Фото ----------

func (h *GalleryHandler) ItemsList(c echo.Context) error {
	var items []models.GalleryItem
	if err := h.DB.Order("category_id ASC, sort_order ASC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

func (h *GalleryHandler) ItemCreate(c echo.Context) error {
	var item models.GalleryItem
	if err := c.Bind(&item); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if item.CategoryID == 0 || item.Image == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Категория и фото обязательны"})
	}
	if err := h.DB.Create(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, item)
}

func (h *GalleryHandler) ItemUpdate(c echo.Context) error {
	id := c.Param("id")
	var item models.GalleryItem
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Фото не найдено"})
	}
	var payload models.GalleryItem
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	item.CategoryID = payload.CategoryID
	item.Image = payload.Image
	item.Alt = payload.Alt
	item.SortOrder = payload.SortOrder
	h.DB.Save(&item)
	return c.JSON(http.StatusOK, item)
}

func (h *GalleryHandler) ItemDelete(c echo.Context) error {
	id := c.Param("id")
	var item models.GalleryItem
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Фото не найдено"})
	}
	h.DB.Delete(&item)
	return c.JSON(http.StatusOK, map[string]string{"message": "Фото удалено"})
}

// slugify — простая транслитерация (используется в нескольких handlers)
func slugify(text string) string {
	translit := map[rune]string{
		'а': "a", 'б': "b", 'в': "v", 'г': "g", 'д': "d", 'е': "e", 'ё': "yo",
		'ж': "zh", 'з': "z", 'и': "i", 'й': "y", 'к': "k", 'л': "l", 'м': "m",
		'н': "n", 'о': "o", 'п': "p", 'р': "r", 'с': "s", 'т': "t", 'у': "u",
		'ф': "f", 'х': "kh", 'ц': "ts", 'ч': "ch", 'ш': "sh", 'щ': "shch",
		'ъ': "", 'ы': "y", 'ь': "", 'э': "e", 'ю': "yu", 'я': "ya",
	}

	result := ""
	// ↓ ГЛАВНОЕ ИСПРАВЛЕНИЕ — приводим к нижнему регистру
	for _, r := range []rune(strings.ToLower(text)) {
		if v, ok := translit[r]; ok {
			result += v
		} else if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			result += string(r)
		} else if r == ' ' || r == '-' {
			result += "-"
		}
	}
	// Убираем дефисы в начале и в конце
	for len(result) > 0 && (result[0] == '-' || result[len(result)-1] == '-') {
		if result[0] == '-' {
			result = result[1:]
		} else {
			result = result[:len(result)-1]
		}
	}
	// Убираем повторные дефисы
	for i := 0; i < len(result)-1; i++ {
		if result[i] == '-' && result[i+1] == '-' {
			result = result[:i] + result[i+1:]
			i--
		}
	}
	return result
}
