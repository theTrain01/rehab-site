package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type SpecialistHandler struct {
	DB *gorm.DB
}

func (h *SpecialistHandler) List(c echo.Context) error {
	var items []models.Specialist
	if err := h.DB.Where("published = ?", true).Order("sort_order ASC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

func (h *SpecialistHandler) AdminList(c echo.Context) error {
	var items []models.Specialist
	if err := h.DB.Order("sort_order ASC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

func (h *SpecialistHandler) GetBySlug(c echo.Context) error {
	slug := c.Param("slug")
	var item models.Specialist
	if err := h.DB.Where("slug = ? AND published = ?", slug, true).First(&item).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Специалист не найден"})
	}
	return c.JSON(http.StatusOK, item)
}

func (h *SpecialistHandler) Create(c echo.Context) error {
	var item models.Specialist
	if err := c.Bind(&item); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}
	if item.Slug == "" || item.Name == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Имя и slug обязательны"})
	}
	var existing models.Specialist
	if err := h.DB.Where("slug = ?", item.Slug).First(&existing).Error; err == nil {
		return c.JSON(http.StatusConflict, map[string]string{"error": "Специалист с таким slug уже существует"})
	}
	if err := h.DB.Create(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, item)
}

func (h *SpecialistHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var item models.Specialist
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Специалист не найден"})
	}
	var payload models.Specialist
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}
	item.Name = payload.Name
	item.Slug = payload.Slug
	item.Position = payload.Position
	item.Education = payload.Education
	item.Qualification = payload.Qualification
	item.Experience = payload.Experience
	item.Specialization = payload.Specialization
	item.Bio = payload.Bio
	item.Photo = payload.Photo
	item.SeoTitle = payload.SeoTitle
	item.SeoDescription = payload.SeoDescription
	item.Published = payload.Published
	item.SortOrder = payload.SortOrder
	if err := h.DB.Save(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusOK, item)
}

func (h *SpecialistHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var item models.Specialist
	if err := h.DB.First(&item, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Специалист не найден"})
	}
	if err := h.DB.Delete(&item).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка удаления"})
	}
	return c.JSON(http.StatusOK, map[string]string{"message": "Специалист удалён"})
}
