package handlers

import (
	"net/http"
	"time"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type NewsHandler struct {
	DB *gorm.DB
}

// PublicList — только опубликованные, сортировка по дате (свежие сверху)
func (h *NewsHandler) PublicList(c echo.Context) error {
	var items []models.NewsPost
	if err := h.DB.Where("published = ?", true).Order("published_at DESC, created_at DESC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

// PublicGetBySlug — публичная статья по slug
func (h *NewsHandler) PublicGetBySlug(c echo.Context) error {
	slug := c.Param("slug")
	var item models.NewsPost
	if err := h.DB.Where("slug = ? AND published = ?", slug, true).First(&item).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Статья не найдена"})
	}
	return c.JSON(http.StatusOK, item)
}

// AdminList — все статьи (для админки)
func (h *NewsHandler) AdminList(c echo.Context) error {
	var items []models.NewsPost
	if err := h.DB.Order("created_at DESC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

// AdminGetByID — одна статья по ID (для редактирования)
func (h *NewsHandler) AdminGetByID(c echo.Context) error {
	id := c.Param("id")
	var item models.NewsPost
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Статья не найдена"})
	}
	return c.JSON(http.StatusOK, item)
}

func (h *NewsHandler) Create(c echo.Context) error {
	var item models.NewsPost
	if err := c.Bind(&item); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if item.Slug == "" || item.Title == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Title и slug обязательны"})
	}
	var existing models.NewsPost
	if err := h.DB.Where("slug = ?", item.Slug).First(&existing).Error; err == nil {
		return c.JSON(http.StatusConflict, map[string]string{"error": "Статья с таким slug уже существует"})
	}

	// При первой публикации ставим дату
	if item.Published && item.PublishedAt == nil {
		now := time.Now()
		item.PublishedAt = &now
	}

	if err := h.DB.Create(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, item)
}

func (h *NewsHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var item models.NewsPost
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Статья не найдена"})
	}

	var payload models.NewsPost
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}

	wasPublished := item.Published

	item.Slug = payload.Slug
	item.Title = payload.Title
	item.H1 = payload.H1
	item.Excerpt = payload.Excerpt
	item.Content = payload.Content
	item.CoverImage = payload.CoverImage
	item.SeoTitle = payload.SeoTitle
	item.SeoDescription = payload.SeoDescription
	item.Published = payload.Published

	// Автоматически ставим дату публикации при первой публикации
	if !wasPublished && item.Published && item.PublishedAt == nil {
		now := time.Now()
		item.PublishedAt = &now
	}

	if err := h.DB.Save(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusOK, item)
}

func (h *NewsHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var item models.NewsPost
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Статья не найдена"})
	}
	if err := h.DB.Delete(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка удаления"})
	}
	return c.JSON(http.StatusOK, map[string]string{"message": "Статья удалена"})
}
