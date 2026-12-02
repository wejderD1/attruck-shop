export default function () {
  useHead({
    title: "Rejestracja | Attruck.eu – Załóż konto",
    meta: [
      {
        name: "description",
        content:
          "Załóż konto w sklepie Attruck.eu, aby wygodnie przeglądać katalog części i akcesoriów do ciężarówek, zapisywać zamówienia i korzystać z pełnej funkcjonalności sklepu.",
      },
      {
        name: "keywords",
        content:
          "rejestracja, konto użytkownika, Attruck.eu, części do ciężarówek, akcesoria TIR, sklep online, Polska",
      },
      {
        property: "og:title",
        content: "Rejestracja | Attruck.eu – Załóż konto",
      },
      {
        property: "og:description",
        content:
          "Załóż konto w sklepie Attruck.eu, aby wygodnie przeglądać katalog części i akcesoriów do ciężarówek, zapisywać zamówienia i korzystać z pełnej funkcjonalności sklepu.",
      },
      { property: "og:url", content: "https://attruck.eu/user/userRegister" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/user/userRegister" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/user/userRegister" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RegisterAction",
          name: "Rejestracja – Attruck.eu",
          url: "https://attruck.eu/user/userRegister",
          description:
            "Strona rejestracji konta w sklepie Attruck.eu. Załóż konto, aby przeglądać katalog części i akcesoriów do ciężarówek i korzystać z pełnej funkcjonalności sklepu.",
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
