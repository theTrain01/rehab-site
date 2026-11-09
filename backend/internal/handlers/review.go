package handlers

import (
	"net/http"
	"time"

	"github.com/labstack/echo/v4"
	"github.com/rehab-site/backend/internal/models"
	"gorm.io/gorm"
)

type ReviewHandler struct {
	DB *gorm.DB
}

// List — публичный список (только опубликованные)
func (h *ReviewHandler) List(c echo.Context) error {
	var items []models.Review
	if err := h.DB.Where("published = ?", true).Order("created_at DESC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

// AdminList — для админки (все отзывы)
func (h *ReviewHandler) AdminList(c echo.Context) error {
	var items []models.Review
	if err := h.DB.Order("created_at DESC").Find(&items).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка загрузки"})
	}
	return c.JSON(http.StatusOK, items)
}

// Create — публичное добавление отзыва (с сайта, статус = на модерации)
func (h *ReviewHandler) Create(c echo.Context) error {
	var review models.Review
	if err := c.Bind(&review); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if review.Author == "" || review.Text == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Имя и текст обязательны"})
	}
	review.Published = false // по умолчанию на модерации
	if err := h.DB.Create(&review).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusCreated, map[string]string{"message": "Спасибо! Отзыв появится после модерации."})
}

// AdminCreate — создание отзыва из админки (сразу опубликован)
func (h *ReviewHandler) AdminCreate(c echo.Context) error {
	var review models.Review
	if err := c.Bind(&review); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}
	if review.Author == "" || review.Text == "" {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Имя и текст обязательны"})
	}
	if review.Published && review.PublishedAt == nil {
		now := time.Now()
		review.PublishedAt = &now
	}
	if err := h.DB.Create(&review).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusCreated, review)
}

// Update — обновление (для админки)
func (h *ReviewHandler) Update(c echo.Context) error {
	id := c.Param("id")
	var review models.Review
	if err := h.DB.First(&review, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Отзыв не найден"})
	}
	var payload models.Review
	if err := c.Bind(&payload); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Неверный формат"})
	}

	wasPublished := review.Published
	review.Author = payload.Author
	review.Text = payload.Text
	review.Rating = payload.Rating
	review.Photo = payload.Photo
	review.Published = payload.Published

	// Автоматически ставим дату публикации при первой публикации
	if !wasPublished && review.Published && review.PublishedAt == nil {
		now := time.Now()
		review.PublishedAt = &now
	}

	if err := h.DB.Save(&review).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения"})
	}
	return c.JSON(http.StatusOK, review)
}

// Delete — удаление
func (h *ReviewHandler) Delete(c echo.Context) error {
	id := c.Param("id")
	var review models.Review
	if err := h.DB.First(&review, id).Error; err != nil {
		return c.JSON(http.StatusNotFound, map[string]string{"error": "Отзыв не найден"})
	}
	if err := h.DB.Delete(&review).Error; err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка удаления"})
	}
	return c.JSON(http.StatusOK, map[string]string{"message": "Отзыв удалён"})
}
