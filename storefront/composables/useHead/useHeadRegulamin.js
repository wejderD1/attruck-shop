export default function () {
  useHead({
    title: "Regulamin | Attruck.eu",
    meta: [
      {
        name: "description",
        content:
          "Zapoznaj się z Regulaminem Attruck.eu. Dowiedz się o zasadach korzystania ze sklepu, warunkach sprzedaży oraz prawach i obowiązkach użytkowników.",
      },
      {
        name: "keywords",
        content:
          "regulamin, zasady korzystania, Attruck.eu, sklep online, prawa użytkownika, obowiązki użytkownika, zakupy online, Polska",
      },
      {
        property: "og:title",
        content: "Regulamin | Attruck.eu",
      },
      {
        property: "og:description",
        content:
          "Przeczytaj Regulamin Attruck.eu, aby poznać zasady korzystania ze sklepu, warunki sprzedaży oraz prawa i obowiązki użytkowników.",
      },
      {
        property: "og:url",
        content: "https://attruck.eu/regulamin",
      },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/regulamin" },
      {
        rel: "alternate",
        hreflang: "pl",
        href: "https://attruck.eu/regulamin",
      },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Regulamin – Attruck.eu",
          url: "https://attruck.eu/regulamin",
          description:
            "Regulamin Attruck.eu – informacje o zasadach korzystania ze sklepu, warunkach sprzedaży oraz prawach i obowiązkach użytkowników.",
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
