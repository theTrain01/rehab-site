package handlers

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type SettingsHandler struct {
	DB *gorm.DB
}

// PublicGet — возвращает все настройки в виде map (key → value)
func (h *SettingsHandler) PublicGet(c echo.Context) error {
	var items []models.SiteSetting
	if err := h.DB.Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	result := make(map[string]string)
	for _, item := range items {
		result[item.Key] = item.Value
	}
	return c.JSON(http.StatusOK, result)
}

// Update — массовое обновление (принимает map)
func (h *SettingsHandler) Update(c echo.Context) error {
	var payload map[string]string
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}

	for key, value := range payload {
		var setting models.SiteSetting
		err := h.DB.Where("key = ?", key).First(&setting).Error
		if err == gorm.ErrRecordNotFound {
			setting = models.SiteSetting{Key: key, Value: value}
			if err := h.DB.Create(&setting).Error; err != nil {
				return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения: " + key})
			}
		} else {
			setting.Value = value
			if err := h.DB.Save(&setting).Error; err != nil {
				return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка обновления: " + key})
			}
		}
	}

	return h.PublicGet(c)
}
