package config

import (
	"os"
	"strconv"
)

type Config struct {
	BackendPort     string
	DatabaseURL     string
	JWTSecret       string
	JWTExpiresHours int
	UploadsDir      string
}

func Load() *Config {
	return &Config{
		BackendPort:     getEnv("BACKEND_PORT", "8080"),
		DatabaseURL:     getEnv("DATABASE_URL", ""),
		JWTSecret:       getEnv("JWT_SECRET", "dev_only_change_me"),
		JWTExpiresHours: getEnvInt("JWT_EXPIRES_HOURS", 24),
		UploadsDir:      getEnv("UPLOADS_DIR", "./uploads"),
	}
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func getEnvInt(key string, fallback int) int {
	if v := os.Getenv(key); v != "" {
		if n, err := strconv.Atoi(v); err == nil {
			return n
		}
	}
	return fallback
}
