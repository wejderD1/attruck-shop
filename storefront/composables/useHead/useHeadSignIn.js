export default function () {
  useHead({
    title: "Logowanie | Attruck.eu – Zaloguj się do konta",
    meta: [
      {
        name: "description",
        content:
          "Zaloguj się do swojego konta w sklepie Attruck.eu, aby przeglądać zamówienia, zapisywać ulubione części i akcesoria do ciężarówek oraz korzystać z pełnej funkcjonalności sklepu.",
      },
      {
        name: "keywords",
        content:
          "logowanie, konto użytkownika, Attruck.eu, części do ciężarówek, akcesoria TIR, sklep online, Polska",
      },
      {
        property: "og:title",
        content: "Logowanie | Attruck.eu – Zaloguj się do konta",
      },
      {
        property: "og:description",
        content:
          "Zaloguj się do swojego konta w sklepie Attruck.eu, aby przeglądać zamówienia, zapisywać ulubione części i akcesoria do ciężarówek oraz korzystać z pełnej funkcjonalności sklepu.",
      },
      { property: "og:url", content: "https://attruck.eu/user/userSignIn" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/user/userSignIn" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/user/userSignIn" },
    ],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LoginAction",
          name: "Logowanie – Attruck.eu",
          url: "https://attruck.eu/user/userSignIn",
          description:
            "Strona logowania do konta w sklepie Attruck.eu. Zaloguj się, aby przeglądać zamówienia, zapisywać ulubione części i akcesoria do ciężarówek oraz korzystać z pełnej funkcjonalności sklepu.",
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
