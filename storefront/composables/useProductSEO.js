import { useHead } from '#imports'

export function useProductSEO(product) {
  const description = `Kup ${product.name}${product.brand ? " od " + product.brand : ""} do TIR w Attruck.eu. Szybka wysyłka, atrakcyjne ceny, profesjonalny serwis.`;
  const keywords = [
    product.name,
    "części TIR",
    "akcesoria samochodowe",
    "Attruck",
    product.brand || "",
    product.category || "",
  ].filter(Boolean).join(", ");

  useHead({
    title: `${product.name} – Attruck.eu`,
    meta: [
      { name: "description", content: description },
      { name: "keywords", content: keywords }
    ]
  });
}
