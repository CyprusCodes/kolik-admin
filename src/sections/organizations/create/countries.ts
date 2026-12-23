export const TRNC_COUNTRY_NAME = "Turkish Republic of Northern Cyprus";

const TRNC_SEARCH_ALIASES = ["Northern Cyprus", "North Cyprus", "TRNC", "KKTC", "Kuzey Kıbrıs"];

export const countries = [
  TRNC_COUNTRY_NAME,
  "Cyprus",
  "Germany",
  "Greece",
  "Netherlands",
  "Nigeria",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
];

export const countrySearchText = (country: string) =>
  country === TRNC_COUNTRY_NAME ? [country, ...TRNC_SEARCH_ALIASES].join(" ") : country;
