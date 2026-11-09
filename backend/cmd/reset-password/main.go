package main

import (
	"flag"
	"log"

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

	email := flag.String("email", "admin@denal.ru", "Email пользователя")
	newPassword := flag.String("password", "", "Новый пароль (обязательно)")
	flag.Parse()

	if *newPassword == "" {
		log.Fatal("❌ Укажи новый пароль через флаг -password")
	}

	var user models.User
	if err := db.Where("email = ?", *email).First(&user).Error; err != nil {
		log.Fatalf("❌ Пользователь с email %s не найден", *email)
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(*newPassword), bcrypt.DefaultCost)
	if err != nil {
		log.Fatal("Ошибка хеширования:", err)
	}

	user.PasswordHash = string(hash)
	if err := db.Save(&user).Error; err != nil {
		log.Fatal("Ошибка сохранения:", err)
	}

	log.Printf("✅ Пароль для %s успешно изменён на: %s", *email, *newPassword)
}
