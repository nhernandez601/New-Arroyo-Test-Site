// Every page is built twice: English at "/" and Spanish at "/es/".
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: "en" } },
  { params: { lang: "es" }, props: { lang: "es" } },
];
