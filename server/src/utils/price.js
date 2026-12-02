function calcRetailPrice(price, group) {
  let basePrice = Number(price);
  
  basePrice *= 1.23; // Добавляем налог 23%

  let markup = 0;
  switch (group) {
    case "VART":
    case "EXID":
    case "BANN":
    case "MTXC":
    case "MAH4":
    case "HCC":
    case "HE2":
    case "MIT":
    case "ASPO":
      markup = 0.25;
      break;

    case "MAH6":
    case "NIS":
    case "NRF":
    case "WAS":
    case "CX":
      markup = 0.3;
      break;

    case "CTT":
    case "FIRE":
    case "MONR":
    case "PR":
    case "SAPO":
      markup = 0.35;
      break;

    case "LUST":
    case "MTX9":
    case "EMA":
      markup = 0.4;
      break;

    case "BOZ":
    case "TKAR":
    case "TL":
      markup = 0.45;
      break;

    default:
      markup = 0.2;
  }

  const retailPrice = basePrice * (1 + markup);

  // 4. Округляем до двух знаков после запятой
  return +retailPrice.toFixed(2);
}

module.exports = { calcRetailPrice };
