export default function () {
  useHead({
    title: "Zamówienie | Attruck.eu – Finalizacja zakupów",
    meta: [
      {
        name: "description",
        content:
          "Sfinalizuj swoje zakupy w sklepie Attruck.eu. Wybierz metodę płatności i dostawy, wprowadź dane osobowe i złóż zamówienie na części i akcesoria do ciężarówek.",
      },
      {
        name: "keywords",
        content:
          "zamówienie, checkout, finalizacja zakupów, części do ciężarówek, akcesoria TIR, Attruck.eu, płatność online, dostawa, dane osobowe, Polska",
      },
      {
        property: "og:title",
        content: "Zamówienie | Attruck.eu – Finalizacja zakupów",
      },
      {
        property: "og:description",
        content:
          "Sfinalizuj swoje zakupy w sklepie Attruck.eu. Wybierz metodę płatności i dostawy, wprowadź dane osobowe i złóż zamówienie na części i akcesoria do ciężarówek.",
      },
      { property: "og:url", content: "https://attruck.eu/order/" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/order/" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/order/" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CheckoutPage",
          name: "Zamówienie – Attruck.eu",
          url: "https://attruck.eu/order",
          description:
            "Strona finalizacji zamówienia w sklepie Attruck.eu. Wybierz metodę płatności i dostawy oraz wprowadź dane osobowe, aby zakończyć zakupy.",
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
