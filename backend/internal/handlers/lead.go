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
	Name     string `json:"name"`
	Phone    string `json:"phone"`
	Comment  string `json:"comment"`
	Honeypot string `json:"honeypot"`
}

func (h *LeadHandler) Create(c echo.Context) error {
	req := new(LeadRequest)
	if err := c.Bind(req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат данных"})
	}

	// === Honeypot — если заполнено, это бот ===
	if strings.TrimSpace(req.Honeypot) != "" {
		// Притворяемся, что всё ок — бот не узнает, что его поймали
		return c.JSON(http.StatusCreated, map[string]string{"message": "Заявка принята"})
	}

	// === Валидация телефона ===
	phone := strings.TrimSpace(req.Phone)
	if phone == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Телефон обязателен"})
	}

	// Считаем только цифры
	digits := strings.Map(func(r rune) rune {
		if r >= '0' && r <= '9' {
			return r
		}
		return -1
	}, phone)

	// Российский формат: 11 цифр, начинается на 7 или 8
	isRussian := len(digits) == 11 && (digits[0] == '7' || digits[0] == '8')
	// Международный: начинается с +, 10–15 цифр
	isInternational := strings.HasPrefix(phone, "+") && len(digits) >= 10 && len(digits) <= 15

	if !isRussian && !isInternational {
		return c.JSON(http.StatusBadRequest, map[string]string{
			"error": "Введите корректный номер: +7 (999) 123-45-67 или 8 (999) 123-45-67",
		})
	}

	// === Валидация имени ===
	name := strings.TrimSpace(req.Name)
	if name == "" {
		name = "Аноним"
	} else {
		runeLen := len([]rune(name))
		if runeLen < 2 {
			return c.JSON(http.StatusBadRequest, map[string]string{
				"error": "Имя слишком короткое",
			})
		}
		if runeLen > 100 {
			return c.JSON(http.StatusBadRequest, map[string]string{
				"error": "Имя слишком длинное (максимум 100 символов)",
			})
		}
		// Разрешено: буквы (кириллица/латиница), пробел, дефис, апостроф
		validName := true
		for _, r := range name {
			isLetter := (r >= 'а' && r <= 'я') || (r >= 'А' && r <= 'Я') ||
				r == 'ё' || r == 'Ё' ||
				(r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') ||
				r == ' ' || r == '-' || r == '\''
			if !isLetter {
				validName = false
				break
			}
		}
		if !validName {
			return c.JSON(http.StatusBadRequest, map[string]string{
				"error": "Имя может содержать только буквы, пробел и дефис",
			})
		}
	}

	// === Валидация комментария ===
	if len([]rune(req.Comment)) > 2000 {
		return c.JSON(http.StatusBadRequest, map[string]string{
			"error": "Комментарий слишком длинный (максимум 2000 символов)",
		})
	}

	lead := models.Lead{
		Name:    name,
		Phone:   phone,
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
