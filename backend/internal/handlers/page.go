package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type PageHandler struct {
	DB *gorm.DB
}

// GetBySlug — публичное получение страницы по slug
func (h *PageHandler) GetBySlug(c echo.Context) error {
	slug := c.Param("slug")
	var page models.Page
	if err := h.DB.Where("slug = ? AND published = ?", slug, true).First(&page).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Страница не найдена"})
	}
	return c.JSON(http.StatusOK, page)
}

// AdminList — все страницы для админки
func (h *PageHandler) AdminList(c echo.Context) error {
	var pages []models.Page
	if err := h.DB.Order("id ASC").Find(&pages).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, pages)
}

// AdminGet — получить одну страницу по ID
func (h *PageHandler) AdminGet(c echo.Context) error {
	id := c.Param("id")
	var page models.Page
	if err := h.DB.First(&page, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Страница не найдена"})
	}
	return c.JSON(http.StatusOK, page)
}

// Create — создать страницу
func (h *PageHandler) Create(c echo.Context) error {
	var page models.Page
	if err := c.Bind(&page); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if page.Slug == "" || page.Title == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Slug и название обязательны"})
	}
	var existing models.Page
	if err := h.DB.Where("slug = ?", page.Slug).First(&existing).Error; err == nil {
		return c.JSON(http.StatusConflict, map[string]string{"error": "Страница с таким slug уже существует"})
	}
	if err := h.DB.Create(&page).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, page)
}

// Update — обновить страницу
func (h *PageHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var page models.Page
	if err := h.DB.First(&page, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Страница не найдена"})
	}
	var payload models.Page
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	page.Slug = payload.Slug
	page.Title = payload.Title
	page.H1 = payload.H1
	page.Content = payload.Content
	page.SeoTitle = payload.SeoTitle
	page.SeoDescription = payload.SeoDescription
	page.Published = payload.Published
	page.Noindex = payload.Noindex
	if err := h.DB.Save(&page).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusOK, page)
}

// Delete — удалить страницу
func (h *PageHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var page models.Page
	if err := h.DB.First(&page, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Страница не найдена"})
	}
	h.DB.Delete(&page)
	return c.JSON(http.StatusOK, map[string]string{"message": "Страница удалена"})
}

func (h *PageHandler) PublicList(c echo.Context) error {
	var pages []models.Page
	if err := h.DB.Where("published = ?", true).Order("id ASC").Find(&pages).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, pages)
}
