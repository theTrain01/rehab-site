export function JsonLd() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      name: "Центр реабилитации DeNAL",
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`, // Путь к логотипу
      image: `${siteUrl}/images/og-default.jpg`,
      description: "Комплексная помощь, поддержка и создание условий для восстановления.",
      telephone: "+7 (928) 746-92-92", // Берем из настроек, но пока хардкод
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Б. Зязикова, д. 9",
        addressLocality: "Магас",
        addressCountry: "RU",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      sameAs: [
        "https://t.me/rcdenal",
        "https://wa.me/79287469292",
      ],
    };
  
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    );
  }