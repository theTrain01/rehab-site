package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type DocumentHandler struct {
	DB *gorm.DB
}

// PublicList — публичный список документов
func (h *DocumentHandler) PublicList(c echo.Context) error {
	var docs []models.Document
	if err := h.DB.Order("sort_order ASC").Find(&docs).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, docs)
}

func (h *DocumentHandler) Create(c echo.Context) error {
	var doc models.Document
	if err := c.Bind(&doc); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if doc.Title == "" || doc.File == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Название и файл обязательны"})
	}
	if err := h.DB.Create(&doc).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, doc)
}

func (h *DocumentHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var doc models.Document
	if err := h.DB.First(&doc, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Документ не найден"})
	}
	var payload models.Document
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	doc.Title = payload.Title
	doc.File = payload.File
	doc.Description = payload.Description
	doc.SortOrder = payload.SortOrder
	h.DB.Save(&doc)
	return c.JSON(http.StatusOK, doc)
}

func (h *DocumentHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var doc models.Document
	if err := h.DB.First(&doc, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Документ не найден"})
	}
	h.DB.Delete(&doc)
	return c.JSON(http.StatusOK, map[string]string{"message": "Документ удалён"})
}
