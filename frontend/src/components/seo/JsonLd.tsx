export function JsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["NGO", "LocalBusiness"],
    name: "Благотворительный Фонд «Денал» (Мужество)",
    alternateName: "Центр реабилитации DeNAL",
    legalName:
      "Благотворительный Фонд реабилитации и профилактики наркомании, алкоголизма и игровой зависимости «Денал» (Мужество)",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/og-default.jpg`,
    description:
      "Благотворительный фонд реабилитации и профилактики зависимостей. Комплексная помощь, поддержка и создание условий для восстановления.",
    foundingDate: "2021",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ОГРН",
      value: "1210600004647",
    },
    telephone: "+7 (928) 746-92-92",
    email: "rcdenal@mail.ru",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Магас",
      addressRegion: "Республика Ингушетия",
      addressCountry: "RU",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: ["https://t.me/rcdenal", "https://wa.me/79287469292"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}