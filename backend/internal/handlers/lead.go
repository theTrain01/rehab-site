package handlers

import (
	"net/http"
	"strings"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type LeadHandler struct {
	DB *gorm.DB
}

type LeadRequest struct {
	Name    string `json:"name"`
	Phone   string `json:"phone"`
	Comment string `json:"comment"`
}

func (h *LeadHandler) Create(c echo.Context) error {
	req := new(LeadRequest)
	if err := c.Bind(req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}

	// Телефон обязателен всегда (иначе не сможем связаться)
	if strings.TrimSpace(req.Phone) == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Телефон обязателен"})
	}

	// Если имя не указано — это анонимная заявка
	name := strings.TrimSpace(req.Name)
	if name == "" {
		name = "Аноним"
	}

	lead := models.Lead{
		Name:    name,
		Phone:   strings.TrimSpace(req.Phone),
		Comment: req.Comment,
		Status:  "new",
	}

	if err := h.DB.Create(&lead).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения в базу"})
	}

	return c.JSON(http.StatusCreated, map[string]string{"message": "Заявка успешно принята"})
}

// List — возвращает все заявки (для админки)
func (h *LeadHandler) List(c echo.Context) error {
	var leads []models.Lead
	if err := h.DB.Order("created_at DESC").Find(&leads).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки заявок"})
	}
	return c.JSON(http.StatusOK, leads)
}

// UpdateStatus — меняет статус заявки
func (h *LeadHandler) UpdateStatus(c echo.Context) error {
	id := c.Param("id")

	var payload struct {
		Status string `json:"status"`
	}
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}

	// Проверяем допустимые статусы
	validStatuses := map[string]bool{"new": true, "in_progress": true, "closed": true}
	if !validStatuses[payload.Status] {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Недопустимый статус"})
	}

	var lead models.Lead
	if err := h.DB.First(&lead, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Заявка не найдена"})
	}

	lead.Status = payload.Status
	if err := h.DB.Save(&lead).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}

	return c.JSON(http.StatusOK, lead)
}

// Delete — удаляет заявку
func (h *LeadHandler) Delete(c echo.Context) error {
	id := c.Param("id")

	var lead models.Lead
	if err := h.DB.First(&lead, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Заявка не найдена"})
	}

	if err := h.DB.Delete(&lead).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка удаления"})
	}

	return c.JSON(http.StatusOK, map[string]string{"message": "Заявка удалена"})
}
