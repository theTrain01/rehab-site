package main

import (
	"log"
	"net/http"
	"time"

	"github.com/joho/godotenv"
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"

	"github.com/rehab-site/backend/internal/config"
	"github.com/rehab-site/backend/internal/database"
	"github.com/rehab-site/backend/internal/handlers"
)

func main() {
	// Загружаем .env файл (если он есть)
	if err := godotenv.Load(); err != nil {
		log.Println("⚠️  ОШИБКА ЗАГРУЗКИ .env ФАЙЛА:", err)
	} else {
		log.Println("✅ .env файл успешно загружен!")
	}

	cfg := config.Load()
	if cfg.DatabaseURL == "" {
		log.Fatal("DATABASE_URL не задан в .env")
	}

	db := database.Connect(cfg.DatabaseURL)

	e := echo.New()
	e.Use(middleware.Recover())
	e.Use(middleware.RequestID())
	e.Use(middleware.Logger())
	e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{
			"http://localhost:3000",
			"http://127.0.0.1:3000",
			"http://192.168.0.105:3000",
		},
		AllowMethods:     []string{echo.GET, echo.POST, echo.PUT, echo.PATCH, echo.DELETE},
		AllowCredentials: true,
	}))

	// --- Раздача загруженных файлов ---
	e.Static("/uploads", cfg.UploadsDir)

	// --- Хендлеры ---
	h := &handlers.HealthHandler{DB: db}
	leadHandler := &handlers.LeadHandler{DB: db}
	authHandler := &handlers.AuthHandler{DB: db, Cfg: cfg}
	serviceHandler := &handlers.ServiceHandler{DB: db}
	uploadHandler := &handlers.UploadHandler{UploadsDir: cfg.UploadsDir}
	programHandler := &handlers.ProgramHandler{DB: db}
	specialistHandler := &handlers.SpecialistHandler{DB: db}
	reviewHandler := &handlers.ReviewHandler{DB: db}
	faqHandler := &handlers.FaqHandler{DB: db}
	settingsHandler := &handlers.SettingsHandler{DB: db}
	galleryHandler := &handlers.GalleryHandler{DB: db}
	documentHandler := &handlers.DocumentHandler{DB: db}
	pageHandler := &handlers.PageHandler{DB: db}
	newsHandler := &handlers.NewsHandler{DB: db}

	// --- Rate limiter для заявок: 3 запроса в 10 минут с одного IP ---
	leadsLimiter := middleware.RateLimiterWithConfig(middleware.RateLimiterConfig{
		Store: middleware.NewRateLimiterMemoryStoreWithConfig(
			middleware.RateLimiterMemoryStoreConfig{
				Rate:      3,
				Burst:     3,
				ExpiresIn: 10 * time.Minute,
			},
		),
		IdentifierExtractor: func(c echo.Context) (string, error) {
			return c.RealIP(), nil
		},
		ErrorHandler: func(c echo.Context, err error) error {
			return c.JSON(http.StatusTooManyRequests, map[string]string{
				"error": "Слишком много заявок. Попробуйте через несколько минут.",
			})
		},
	})

	// --- Публичные роуты ---
	e.GET("/health", h.Check)
	e.POST("/api/leads", leadHandler.Create, leadsLimiter)
	e.POST("/api/auth/login", authHandler.Login)
	e.GET("/api/reviews", reviewHandler.List)
	e.POST("/api/reviews", reviewHandler.Create)
	e.GET("/api/services", serviceHandler.List)
	e.GET("/api/services/:slug", serviceHandler.GetBySlug)
	e.GET("/api/programs", programHandler.List)
	e.GET("/api/programs/:slug", programHandler.GetBySlug)
	e.GET("/api/specialists", specialistHandler.List)
	e.GET("/api/specialists/:slug", specialistHandler.GetBySlug)
	e.GET("/api/faq", faqHandler.PublicList)
	e.GET("/api/settings", settingsHandler.PublicGet)
	e.GET("/api/gallery", galleryHandler.PublicList)
	e.GET("/api/documents", documentHandler.PublicList)
	e.GET("/api/pages/:slug", pageHandler.GetBySlug)
	e.GET("/api/pages", pageHandler.PublicList)
	e.GET("/api/news", newsHandler.PublicList)
	e.GET("/api/news/:slug", newsHandler.PublicGetBySlug)

	// --- Защищённые роуты (только с токеном) ---
	adminGroup := e.Group("/api/admin")
	adminGroup.Use(handlers.AuthMiddleware(cfg))

	adminGroup.GET("/me", func(c echo.Context) error {
		return c.JSON(http.StatusOK, map[string]interface{}{
			"message": "Вы авторизованы!",
			"user_id": c.Get("user_id"),
		})
	})

	adminGroup.POST("/change-password", authHandler.ChangePassword)

	// Заявки
	adminGroup.GET("/leads", leadHandler.List)
	adminGroup.PATCH("/leads/:id/status", leadHandler.UpdateStatus)
	adminGroup.DELETE("/leads/:id", leadHandler.Delete)

	// Услуги
	adminGroup.GET("/services", serviceHandler.AdminList)
	adminGroup.POST("/services", serviceHandler.Create)
	adminGroup.PUT("/services/:id", serviceHandler.Update)
	adminGroup.DELETE("/services/:id", serviceHandler.Delete)

	// Программы
	adminGroup.GET("/programs", programHandler.AdminList)
	adminGroup.POST("/programs", programHandler.Create)
	adminGroup.PUT("/programs/:id", programHandler.Update)
	adminGroup.DELETE("/programs/:id", programHandler.Delete)

	// Специалисты
	adminGroup.GET("/specialists", specialistHandler.AdminList)
	adminGroup.POST("/specialists", specialistHandler.Create)
	adminGroup.PUT("/specialists/:id", specialistHandler.Update)
	adminGroup.DELETE("/specialists/:id", specialistHandler.Delete)

	// Загрузка файлов
	adminGroup.POST("/upload", uploadHandler.Upload)

	// Отзывы
	adminGroup.GET("/reviews", reviewHandler.AdminList)
	adminGroup.POST("/reviews", reviewHandler.AdminCreate)
	adminGroup.PUT("/reviews/:id", reviewHandler.Update)
	adminGroup.DELETE("/reviews/:id", reviewHandler.Delete)

	// FAQ: категории
	adminGroup.GET("/faq/categories", faqHandler.CategoriesList)
	adminGroup.POST("/faq/categories", faqHandler.CategoryCreate)
	adminGroup.PUT("/faq/categories/:id", faqHandler.CategoryUpdate)
	adminGroup.DELETE("/faq/categories/:id", faqHandler.CategoryDelete)

	// FAQ: вопросы
	adminGroup.GET("/faq/items", faqHandler.ItemsList)
	adminGroup.POST("/faq/items", faqHandler.ItemCreate)
	adminGroup.PUT("/faq/items/:id", faqHandler.ItemUpdate)
	adminGroup.DELETE("/faq/items/:id", faqHandler.ItemDelete)

	// Настройки
	adminGroup.GET("/settings", settingsHandler.PublicGet)
	adminGroup.PUT("/settings", settingsHandler.Update)

	// Галерея: категории
	adminGroup.GET("/gallery/categories", galleryHandler.CategoriesList)
	adminGroup.POST("/gallery/categories", galleryHandler.CategoryCreate)
	adminGroup.PUT("/gallery/categories/:id", galleryHandler.CategoryUpdate)
	adminGroup.DELETE("/gallery/categories/:id", galleryHandler.CategoryDelete)

	// Галерея: фото
	adminGroup.GET("/gallery/items", galleryHandler.ItemsList)
	adminGroup.POST("/gallery/items", galleryHandler.ItemCreate)
	adminGroup.PUT("/gallery/items/:id", galleryHandler.ItemUpdate)
	adminGroup.DELETE("/gallery/items/:id", galleryHandler.ItemDelete)

	// Документы
	adminGroup.POST("/documents", documentHandler.Create)
	adminGroup.PUT("/documents/:id", documentHandler.Update)
	adminGroup.DELETE("/documents/:id", documentHandler.Delete)

	// Страницы
	adminGroup.GET("/pages", pageHandler.AdminList)
	adminGroup.GET("/pages/:id", pageHandler.AdminGet)
	adminGroup.POST("/pages", pageHandler.Create)
	adminGroup.PUT("/pages/:id", pageHandler.Update)
	adminGroup.DELETE("/pages/:id", pageHandler.Delete)

	// Новости
	adminGroup.GET("/news", newsHandler.AdminList)
	adminGroup.GET("/news/:id", newsHandler.AdminGetByID)
	adminGroup.POST("/news", newsHandler.Create)
	adminGroup.PUT("/news/:id", newsHandler.Update)
	adminGroup.DELETE("/news/:id", newsHandler.Delete)

	log.Printf("🚀 API listening on :%s", cfg.BackendPort)
	if err := e.Start(":" + cfg.BackendPort); err != nil {
		log.Fatal(err)
	}
}
