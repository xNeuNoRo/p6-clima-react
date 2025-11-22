export type Country = {
  code: string;
  name: string;
};

export type Search = {
  city: string;
  country: string;
};

// Forma de "hardtipar" una API, no recomendada
// No es necesario tipar toda la respuesta, solo lo que requiera
// export type Weather = {
//   name: string;
//   main: {
//     temp: number;
//     temp_max: number;
//     temp_min: number;
//   };
// };
