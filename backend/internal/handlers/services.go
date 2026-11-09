package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type ServiceHandler struct {
	DB *gorm.DB
}

// List — публичный список услуг (только опубликованные)
func (h *ServiceHandler) List(c echo.Context) error {
	var services []models.Service
	if err := h.DB.Where("published = ?", true).Order("sort_order ASC").Find(&services).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки услуг"})
	}
	return c.JSON(http.StatusOK, services)
}

// AdminList — список для админки (все услуги, включая черновики)
func (h *ServiceHandler) AdminList(c echo.Context) error {
	var services []models.Service
	if err := h.DB.Order("sort_order ASC").Find(&services).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки услуг"})
	}
	return c.JSON(http.StatusOK, services)
}

// GetBySlug — получение одной услуги по slug
func (h *ServiceHandler) GetBySlug(c echo.Context) error {
	slug := c.Param("slug")
	var service models.Service
	if err := h.DB.Where("slug = ? AND published = ?", slug, true).First(&service).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Услуга не найдена"})
	}
	return c.JSON(http.StatusOK, service)
}

// Create — создание новой услуги
func (h *ServiceHandler) Create(c echo.Context) error {
	var service models.Service
	if err := c.Bind(&service); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}

	if service.Slug == "" || service.Title == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Название и slug обязательны"})
	}

	// Проверка на уникальность slug
	var existing models.Service
	if err := h.DB.Where("slug = ?", service.Slug).First(&existing).Error; err == nil {
		return c.JSON(http.StatusConflict, map[string]string{"error": "Услуга с таким slug уже существует"})
	}

	if err := h.DB.Create(&service).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания услуги"})
	}

	return c.JSON(http.StatusCreated, service)
}

// Update — обновление услуги
func (h *ServiceHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var service models.Service
	if err := h.DB.First(&service, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Услуга не найдена"})
	}

	var payload models.Service
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}

	// Обновляем поля
	service.Title = payload.Title
	service.Slug = payload.Slug
	service.H1 = payload.H1
	service.ShortDesc = payload.ShortDesc
	service.Content = payload.Content
	service.Icon = payload.Icon
	service.Image = payload.Image
	service.SeoTitle = payload.SeoTitle
	service.SeoDescription = payload.SeoDescription
	service.Published = payload.Published
	service.SortOrder = payload.SortOrder

	if err := h.DB.Save(&service).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}

	return c.JSON(http.StatusOK, service)
}

// Delete — удаление услуги
func (h *ServiceHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var service models.Service
	if err := h.DB.First(&service, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Услуга не найдена"})
	}

	if err := h.DB.Delete(&service).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка удаления"})
	}

	return c.JSON(http.StatusOK, map[string]string{"message": "Услуга удалена"})
}
