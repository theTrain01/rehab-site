package models

import "time"

type Base struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// ---------- Пользователи ----------

type User struct {
	Base
	Email        string `gorm:"uniqueIndex;not null" json:"email"`
	PasswordHash string `gorm:"not null" json:"-"`
	Name         string `json:"name"`
	Role         string `gorm:"default:editor;index" json:"role"`
	Active       bool   `gorm:"default:true" json:"active"`
}

// ---------- Заявки ----------

type Lead struct {
	Base
	Name    string `gorm:"not null" json:"name"`
	Phone   string `gorm:"not null" json:"phone"`
	Comment string `gorm:"type:text" json:"comment"`
	Status  string `gorm:"default:new;index" json:"status"`
}

// ---------- Контент ----------

type Page struct {
	Base
	Slug           string `gorm:"uniqueIndex;not null" json:"slug"`
	Title          string `gorm:"not null" json:"title"`
	H1             string `json:"h1"`
	Content        string `gorm:"type:text" json:"content"`
	SeoTitle       string `json:"seo_title"`
	SeoDescription string `json:"seo_description"`
	OGImage        string `json:"og_image"`
	Noindex        bool   `gorm:"default:false" json:"noindex"`
	Published      bool   `gorm:"default:true" json:"published"`
}

type Service struct {
	Base
	Slug           string `gorm:"uniqueIndex;not null" json:"slug"`
	Title          string `gorm:"not null" json:"title"`
	H1             string `json:"h1"`
	ShortDesc      string `gorm:"type:text" json:"short_desc"`
	Content        string `gorm:"type:text" json:"content"`
	Icon           string `json:"icon"`
	Image          string `json:"image"`
	SeoTitle       string `json:"seo_title"`
	SeoDescription string `json:"seo_description"`
	Published      bool   `gorm:"default:true;index" json:"published"`
	SortOrder      int    `gorm:"default:0;index" json:"sort_order"`
}

type Program struct {
	Base
	Slug           string `gorm:"uniqueIndex;not null" json:"slug"`
	Title          string `gorm:"not null" json:"title"`
	H1             string `json:"h1"`
	ShortDesc      string `gorm:"type:text" json:"short_desc"`
	Content        string `gorm:"type:text" json:"content"`
	Duration       string `json:"duration"`
	Image          string `json:"image"`
	SeoTitle       string `json:"seo_title"`
	SeoDescription string `json:"seo_description"`
	Published      bool   `gorm:"default:true;index" json:"published"`
	SortOrder      int    `gorm:"default:0;index" json:"sort_order"`
}

type Specialist struct {
	Base
	Slug           string `gorm:"uniqueIndex;not null" json:"slug"`
	Name           string `gorm:"not null" json:"name"`
	Position       string `json:"position"`
	Education      string `gorm:"type:text" json:"education"`
	Qualification  string `gorm:"type:text" json:"qualification"`
	Experience     string `json:"experience"`
	Specialization string `json:"specialization"`
	Bio            string `gorm:"type:text" json:"bio"`
	Photo          string `json:"photo"`
	SeoTitle       string `json:"seo_title"`
	SeoDescription string `json:"seo_description"`
	Published      bool   `gorm:"default:true;index" json:"published"`
	SortOrder      int    `gorm:"default:0;index" json:"sort_order"`
}

type Review struct {
	Base
	Author      string     `gorm:"not null" json:"author"`
	Text        string     `gorm:"type:text;not null" json:"text"`
	Rating      int        `json:"rating"`
	Photo       string     `json:"photo"`
	Published   bool       `gorm:"default:false;index" json:"published"`
	PublishedAt *time.Time `json:"published_at"`
}

type FaqCategory struct {
	Base
	Slug      string `gorm:"uniqueIndex;not null" json:"slug"`
	Title     string `gorm:"not null" json:"title"`
	SortOrder int    `gorm:"default:0" json:"sort_order"`
}

type FaqItem struct {
	Base
	CategoryID uint   `gorm:"index;not null" json:"category_id"`
	Question   string `gorm:"type:text;not null" json:"question"`
	Answer     string `gorm:"type:text;not null" json:"answer"`
	SortOrder  int    `gorm:"default:0" json:"sort_order"`
	Published  bool   `gorm:"default:true;index" json:"published"`
}

type GalleryCategory struct {
	Base
	Slug      string        `gorm:"uniqueIndex;not null" json:"slug"`
	Title     string        `gorm:"not null" json:"title"`
	SortOrder int           `gorm:"default:0" json:"sort_order"`
	Items     []GalleryItem `gorm:"foreignKey:CategoryID" json:"items,omitempty"`
}

type GalleryItem struct {
	Base
	CategoryID uint   `gorm:"index;not null" json:"category_id"`
	Image      string `gorm:"not null" json:"image"`
	Alt        string `json:"alt"`
	SortOrder  int    `gorm:"default:0" json:"sort_order"`
}

type Document struct {
	Base
	Title       string `gorm:"not null" json:"title"`
	File        string `gorm:"not null" json:"file"`
	Description string `gorm:"type:text" json:"description"`
	SortOrder   int    `gorm:"default:0" json:"sort_order"`
}

type NewsPost struct {
	Base
	Slug           string     `gorm:"uniqueIndex;not null" json:"slug"`
	Title          string     `gorm:"not null" json:"title"`
	H1             string     `json:"h1"`
	Excerpt        string     `gorm:"type:text" json:"excerpt"`
	Content        string     `gorm:"type:text" json:"content"`
	CoverImage     string     `json:"cover_image"`
	SeoTitle       string     `json:"seo_title"`
	SeoDescription string     `json:"seo_description"`
	Published      bool       `gorm:"default:false;index" json:"published"`
	PublishedAt    *time.Time `json:"published_at"`
}

type SiteSetting struct {
	Base
	Key   string `gorm:"uniqueIndex;not null" json:"key"`
	Value string `gorm:"type:text" json:"value"`
}

// AllModels возвращает список для AutoMigrate.
func AllModels() []interface{} {
	return []interface{}{
		&User{}, &Lead{}, &Page{}, &Service{}, &Program{},
		&Specialist{}, &GalleryCategory{}, &GalleryItem{}, &Review{},
		&NewsPost{}, &FaqCategory{}, &FaqItem{}, &Document{}, &SiteSetting{},
	}
}
