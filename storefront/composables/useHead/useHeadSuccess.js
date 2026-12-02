export default function () {
  useHead({
    title: "Zamówienie zakończone | Attruck.eu – Sukces zakupów",
    meta: [
      {
        name: "description",
        content:
          "Twoje zamówienie w sklepie Attruck.eu zostało pomyślnie złożone. Dziękujemy za zakupy części i akcesoriów do ciężarówek. Sprawdź szczegóły zamówienia i oczekuj na dostawę.",
      },
      {
        name: "keywords",
        content:
          "zamówienie zakończone, sukces zakupów, części do ciężarówek, akcesoria TIR, Attruck.eu, potwierdzenie zamówienia, dostawa, Polska",
      },
      {
        property: "og:title",
        content: "Zamówienie zakończone | Attruck.eu – Sukces zakupów",
      },
      {
        property: "og:description",
        content:
          "Twoje zamówienie w sklepie Attruck.eu zostało pomyślnie złożone. Dziękujemy za zakupy części i akcesoriów do ciężarówek. Sprawdź szczegóły zamówienia i oczekuj na dostawę.",
      },
      { property: "og:url", content: "https://attruck.eu/order/success" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/order/success" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/order/success" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OrderConfirmationPage",
          name: "Zamówienie zakończone – Attruck.eu",
          url: "https://attruck.eu/order/success",
          description:
            "Strona potwierdzająca pomyślne złożenie zamówienia w sklepie Attruck.eu. Sprawdź szczegóły zamówienia i oczekuj na dostawę części i akcesoriów do ciężarówek.",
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
