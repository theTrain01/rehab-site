export type GalleryImage = {
    src: string;
    width: number;
    height: number;
    alt: string;
    category: string; // "Территория", "Комнаты", "Кабинеты", "Отдых"
  };
  
  export const galleryData: GalleryImage[] = [
    { src: "/images/gallery/territory-1.jpg", width: 1920, height: 1080, alt: "Территория центра", category: "Территория" },
    { src: "/images/gallery/room-1.jpg", width: 1200, height: 800, alt: "Жилая комната", category: "Комнаты" },
    { src: "/images/gallery/cabinet-1.jpg", width: 1200, height: 800, alt: "Кабинет для занятий", category: "Кабинеты" },
    { src: "/images/gallery/lounge-1.jpg", width: 1200, height: 800, alt: "Зона отдыха", category: "Отдых" },
  ];