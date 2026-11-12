package handlers

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/labstack/echo/v4"
)

type UploadHandler struct {
	UploadsDir string
}

func (h *UploadHandler) Upload(c echo.Context) error {
	file, err := c.FormFile("file")
	if err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Файл не найден"})
	}

	if file.Size > 20*1024*1024 {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Файл слишком большой (макс 20 МБ)"})
	}

	// Разрешённые форматы
	ext := strings.ToLower(filepath.Ext(file.Filename))
	allowed := map[string]bool{
		".jpg": true, ".jpeg": true, ".png": true,
		".webp": true, ".svg": true, ".gif": true,
		".pdf": true, // для документов
	}
	if !allowed[ext] {
		return c.JSON(http.StatusBadRequest, map[string]string{
			"error": "Недопустимый формат. Разрешены: JPG, PNG, WebP, SVG, GIF, PDF",
		})
	}

	// Создаём директорию, если её нет
	if err := os.MkdirAll(h.UploadsDir, 0755); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка создания директории"})
	}

	// Уникальное имя файла: timestamp + расширение
	filename := fmt.Sprintf("%d%s", time.Now().UnixNano(), ext)
	dstPath := filepath.Join(h.UploadsDir, filename)

	src, err := file.Open()
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка открытия файла"})
	}
	defer src.Close()

	dst, err := os.Create(dstPath)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка сохранения файла"})
	}
	defer dst.Close()

	if _, err := io.Copy(dst, src); err != nil {
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "Ошибка записи файла"})
	}

	return c.JSON(http.StatusOK, map[string]string{
		"url": "/uploads/" + filename,
	})
}
