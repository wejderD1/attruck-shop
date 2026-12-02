export default function () {
  useHead({
    title: "Winiki wyszukiwania produktów | Attruck.eu – Zobać części i akcesoria",
    meta: [
      {
        name: "description",
        content:
          "Wyszukaj części i akcesoria do ciężarówek w sklepie Attruck.eu. Wprowadź kod produktu lub nazwę, aby znaleźć interesujące Cię elementy w naszym katalogu.",
      },
      {
        name: "keywords",
        content:
          "wyszukiwanie produktów, części do ciężarówek, akcesoria TIR, Attruck.eu, kod produktu, katalog części, Polska",
      },
      {
        property: "og:title",
        content: "Winiki wyszukiwania produktów | Attruck.eu – Zobać części i akcesoria",
      },
      {
        property: "og:description",
        content:
          "Wyszukaj części i akcesoria do ciężarówek w sklepie Attruck.eu. Wprowadź kod produktu lub nazwę, aby znaleźć interesujące Cię elementy w naszym katalogu.",
      },
      { property: "og:url", content: "https://attruck.eu/products/search" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/products/search" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/products/search" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SearchResultsPage",
          name: "Wyszukiwanie produktów – Attruck.eu",
          url: "https://attruck.eu/products/search",
          description:
            "Strona wyszukiwania produktów w sklepie Attruck.eu. Wprowadź kod lub nazwę produktu, aby znaleźć części i akcesoria do ciężarówek dostępne w naszym katalogu.",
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
