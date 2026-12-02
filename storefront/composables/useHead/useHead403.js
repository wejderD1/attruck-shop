export default function () {
  useHead({
    title: "403 – Dostęp zabroniony | Attruck.eu",
    meta: [
      {
        name: "description",
        content:
          "Nie masz uprawnień do przeglądania tej strony. Jeśli uważasz, że to błąd, skontaktuj się z zespołem Attruck.eu.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "403 – Dostęp zabroniony | Attruck.eu",
      },
      {
        property: "og:description",
        content:
          "Nie masz uprawnień do przeglądania tej strony. Jeśli uważasz, że to błąd, skontaktuj się z zespołem Attruck.eu..",
      },
      { property: "og:url", content: "https://attruck.eu/403" },
    ],
    link: [{ rel: "canonical", href: "https://attruck.eu/403" }],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "403 – Dostęp zabroniony",
          url: "https://attruck.eu/403",
          description: "Dostęp zabroniony do zasobu na Attruck.eu",
        }),
      },
    ],
  });
}
