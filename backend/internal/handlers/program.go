package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type ProgramHandler struct {
	DB *gorm.DB
}

func (h *ProgramHandler) List(c echo.Context) error {
	var programs []models.Program
	if err := h.DB.Where("published = ?", true).Order("sort_order ASC").Find(&programs).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, programs)
}

func (h *ProgramHandler) AdminList(c echo.Context) error {
	var programs []models.Program
	if err := h.DB.Order("sort_order ASC").Find(&programs).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, programs)
}

func (h *ProgramHandler) GetBySlug(c echo.Context) error {
	slug := c.Param("slug")
	var program models.Program
	if err := h.DB.Where("slug = ? AND published = ?", slug, true).First(&program).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Программа не найдена"})
	}
	return c.JSON(http.StatusOK, program)
}

func (h *ProgramHandler) Create(c echo.Context) error {
	var program models.Program
	if err := c.Bind(&program); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}
	if program.Slug == "" || program.Title == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Название и slug обязательны"})
	}

	var existing models.Program
	if err := h.DB.Where("slug = ?", program.Slug).First(&existing).Error; err == nil {
		return c.JSON(http.StatusConflict, map[string]string{"error": "Программа с таким slug уже существует"})
	}

	if err := h.DB.Create(&program).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания"})
	}
	return c.JSON(http.StatusCreated, program)
}

func (h *ProgramHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var program models.Program
	if err := h.DB.First(&program, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Программа не найдена"})
	}

	var payload models.Program
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}

	program.Title = payload.Title
	program.Slug = payload.Slug
	program.H1 = payload.H1
	program.ShortDesc = payload.ShortDesc
	program.Content = payload.Content
	program.Duration = payload.Duration
	program.Image = payload.Image
	program.SeoTitle = payload.SeoTitle
	program.SeoDescription = payload.SeoDescription
	program.Published = payload.Published
	program.SortOrder = payload.SortOrder

	if err := h.DB.Save(&program).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusOK, program)
}

func (h *ProgramHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var program models.Program
	if err := h.DB.First(&program, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Программа не найдена"})
	}
	if err := h.DB.Delete(&program).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка удаления"})
	}
	return c.JSON(http.StatusOK, map[string]string{"message": "Программа удалена"})
}
