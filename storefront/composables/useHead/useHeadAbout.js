export default function () {
  useHead({
    title: `O nas | Attruck.eu – Profesjonalne części i akcesoria do TIR`,
    meta: [
      {
        name: "description",
        content:
          "Dowiedz się więcej o Attruck.eu – zespole specjalistów z pasją do transportu ciężarowego. Oferujemy wysokiej jakości części i akcesoria do TIR, fachowe doradztwo i obsługę klienta na najwyższym poziomie.",
      },
      {
        name: "keywords",
        content:
          "o nas, historia firmy, Attruck.eu, części do ciężarówek, akcesoria do TIR, doświadczenie, zespół ekspertów, transport ciężarowy, wsparcie klienta, profesjonalna obsługa, Polska",
      },
      {
        property: "og:title",
        content:
          "O nas | Attruck.eu – Profesjonalne części i akcesoria do TIR",
      },
      {
        property: "og:description",
        content:
          "Dowiedz się więcej o Attruck.eu – zespole specjalistów z pasją do transportu ciężarowego. Oferujemy wysokiej jakości części i akcesoria do TIR, fachowe doradztwo i obsługę klienta na najwyższym poziomie.",
      },
      { property: "og:url", content: "https://attruck.eu/about/" },
    ],
    link: [
      { rel: "canonical", href: "https://attruck.eu/about/" },
      { rel: "alternate", hreflang: "pl", href: "https://attruck.eu/about/" },
    ],
  });
}
