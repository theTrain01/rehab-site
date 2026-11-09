package main

import (
	"log"
	"os"

	"github.com/joho/godotenv"
	"github.com/rehab-site/backend/internal/config"
	"github.com/rehab-site/backend/internal/database"
	"github.com/rehab-site/backend/internal/models"
	"golang.org/x/crypto/bcrypt"
)

func main() {
	_ = godotenv.Load()
	cfg := config.Load()
	db := database.Connect(cfg.DatabaseURL)

	email := "admin@denal.ru"
	password := "denal8928" // Обязательно поменяй потом в коде или через админку

	var existingUser models.User
	if err := db.Where("email = ?", email).First(&existingUser).Error; err == nil {
		log.Println("✅ Администратор уже существует. Логин:", email)
		return
	}

	// Хешируем пароль
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		log.Fatal(err)
	}

	user := models.User{
		Email:        email,
		PasswordHash: string(hash),
		Name:         "Главный администратор",
		Role:         "admin",
		Active:       true,
	}

	if err := db.Create(&user).Error; err != nil {
		log.Fatal("Ошибка создания админа:", err)
	}

	log.Printf("🎉 Администратор успешно создан!\nЛогин: %s\nПароль: %s\n", email, password)
	os.Exit(0)
}
