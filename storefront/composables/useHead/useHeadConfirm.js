export default function () {
  useHead({
    title: `Potwierdzenie e-mail | Attruck.eu`,
    meta: [
      {
        name: "description",
        content:
          "Potwierdź swój adres e-mail, aby aktywować konto w Attruck.eu. Kliknij w link, aby zakończyć proces rejestracji i uzyskać pełny dostęp do sklepu.",
      },
      {
        name: "keywords",
        content:
          "potwierdzenie e-mail, aktywacja konta, Attruck.eu, rejestracja, link aktywacyjny, potwierdź adres e-mail, części do ciężarówek, akcesoria TIR, Polska",
      },
      {
        property: "og:title",
        content:
          "Potwierdzenie e-mail | Attruck.eu",
      },
      {
        property: "og:description",
        content:
          "Potwierdź swój adres e-mail, aby aktywować konto w Attruck.eu. Kliknij w link, aby zakończyć proces rejestracji i uzyskać pełny dostęp do sklepu.",
      },
      { property: "og:url", content: "https://attruck.eu/confirm-email/" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/confirm-email/" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/confirm-email/" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Potwierdzenie e-mail – Attruck.eu",
          url: "https://attruck.eu/confirm-email",
          description:
            "Strona potwierdzenia adresu e-mail w sklepie Attruck.eu. Kliknij w link aktywacyjny, aby zakończyć rejestrację konta.",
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
