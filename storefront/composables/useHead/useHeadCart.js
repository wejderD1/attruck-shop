export default function () {
  useHead({
    title: `Koszyk | Attruck.eu – Sprawdź swoje zamówienie`,
    meta: [
      {
        name: "description",
        content:
          "Sprawdź produkty w swoim koszyku w sklepie Attruck.eu. Przejrzyj części i akcesoria do ciężarówek, zaktualizuj ilości lub przejdź do finalizacji zamówienia.",
      },
      {
        name: "keywords",
        content:
          "koszyk, zamówienie, części do ciężarówek, akcesoria TIR, Attruck.eu, zakupy online, podsumowanie koszyka, finalizacja zamówienia, Polska, szybka dostawa",
      },
      {
        property: "og:title",
        content:
          "Koszyk | Attruck.eu – Sprawdź swoje zamówienie",
      },
      {
        property: "og:description",
        content:
          "Sprawdź produkty w swoim koszyku w sklepie Attruck.eu. Przejrzyj części i akcesoria do ciężarówek, zaktualizuj ilości lub przejdź do finalizacji zamówienia.",
      },
      { property: "og:url", content: "https://attruck.eu/cart/" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/cart/" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/cart/" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ShoppingCart",
          name: "Koszyk – Attruck.eu",
          url: "https://attruck.eu/cart",
          description:
            "Podsumowanie koszyka zakupowego w sklepie Attruck.eu z częściami i akcesoriami do ciężarówek.",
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
