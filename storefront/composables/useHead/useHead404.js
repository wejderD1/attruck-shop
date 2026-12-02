export default function () {
  useHead({
    title: "404 – Strona nie znaleziona | Attruck.eu",
    meta: [
      {
        name: "description",
        content:
          "Szukana strona nie została znaleziona. Sprawdź adres URL lub wróć do strony głównej Attruck.eu.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "403 – Dostęp zabroniony | Attruck.eu",
      },
      {
        property: "og:description",
        content:
          "Szukana strona nie została znaleziona. Sprawdź adres URL lub wróć do strony głównej Attruck.eu.",
      },
      { property: "og:url", content: "https://attruck.eu/404" },
    ],
    link: [{ rel: "canonical", href: "https://attruck.eu/404" }],
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "404 – Strona nie znaleziona",
          url: "https://attruck.eu/404",
          description: "Nie znaleziono żądanej strony na Attruck.eu",
        }),
      },
    ],
  });
}
