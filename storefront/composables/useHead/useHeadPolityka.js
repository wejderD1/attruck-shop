export default function () {
  useHead({
    title: `Polityka Prywatności | Attruck.eu`,
    meta: [
      {
        name: "description",
        content:
          "Zapoznaj się z Polityką Prywatności Attruck.eu. Dowiedz się, jak chronimy Twoje dane osobowe, jakie informacje gromadzimy i w jaki sposób je wykorzystujemy.",
      },
      {
        name: "keywords",
        content:
          "polityka prywatności, ochrona danych osobowych, RODO, Attruck.eu, prywatność, dane użytkownika, regulamin, bezpieczeństwo danych, Polska",
      },
      { name: "robots", content: "index, follow" }, // Политику приватности обычно индексируют
      { name: "author", content: "Attruck.eu" },
      { name: "copyright", content: "Attruck.eu" },
      { name: "language", content: "pl" },
      { name: "rating", content: "general" },
      { name: "distribution", content: "global" },
      {
        property: "og:title",
        content: "Polityka Prywatności | Attruck.eu",
      },
      {
        property: "og:description",
        content:
          "Przeczytaj Politykę Prywatności Attruck.eu, aby dowiedzieć się, jak dbamy o Twoje dane osobowe i prywatność.",
      },
      {
        property: "og:image",
        content: "https://attruck.eu/_nuxt/Attruck-logo.BP_CN0ny.png",
      },
      { property: "og:url", content: "https://attruck.eu/polityka-prywatnosci" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Attruck.eu" },
      { property: "og:locale", content: "pl_PL" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Polityka Prywatności | Attruck.eu",
      },
      {
        name: "twitter:description",
        content:
          "Dowiedz się, jak Attruck.eu chroni Twoje dane osobowe i zapewnia bezpieczeństwo w Internecie.",
      },
      {
        name: "twitter:image",
        content: "https://attruck.eu/_nuxt/Attruck-logo.BP_CN0ny.png",
      },
      { name: "twitter:site", content: "@attruck_eu" },
      { name: "twitter:creator", content: "@attruck_eu" },
    ],
    link: [
      {
        rel: "canonical",
        href: "https://attruck.eu/polityka-prywatnosci",
      },
      {
        rel: "alternate",
        hreflang: "pl",
        href: "https://attruck.eu/polityka-prywatnosci",
      },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "PrivacyPolicy",
          name: "Polityka Prywatności – Attruck.eu",
          url: "https://attruck.eu/polityka-prywatnosci",
          description:
            "Polityka Prywatności Attruck.eu – informacje o ochronie danych osobowych i zasadach przetwarzania danych użytkowników.",
          publisher: {
            "@type": "Organization",
            name: "Attruck.eu",
            logo: {
              "@type": "ImageObject",
              url: "https://attruck.eu/_nuxt/Attruck-logo.BP_CN0ny.png",
            },
          },
        }),
      },
    ],
  });
}
