import axios from "axios";
import type { Search } from "../types";
// import { string, object, number, InferOutput, parse } from "valibot";
import { z } from "zod";
import { useMemo, useState } from "react";

// Type Guards o Assertion
// function isWeatherResponse(weather: unknown): weather is Weather {
//   return (
//     Boolean(weather) &&
//     typeof weather === "object" &&
//     typeof (weather as Weather).name === "string" &&
//     typeof (weather as Weather).main === "object" &&
//     typeof (weather as Weather).main.temp === "number" &&
//     typeof (weather as Weather).main.temp_max === "number" &&
//     typeof (weather as Weather).main.temp_min === "number"
//   );
// }

// Zod
// Especie de esquema en Zod
const Weather = z.object({
  name: z.string(),
  main: z.object({
    temp: z.number(),
    temp_max: z.number(),
    temp_min: z.number(),
  }),
});
export type Weather = z.infer<typeof Weather>;

// Valibot
// export const WeatherSchema = object({
//   name: string(),
//   main: object({
//     temp: number(),
//     temp_max: number(),
//     temp_min: number(),
//   }),
// });
// type Weather = InferOutput<typeof WeatherSchema>;

const initialState = {
  name: "",
  main: {
    temp: 0,
    temp_max: 0,
    temp_min: 0,
  },
} as Weather;

export default function useWeather() {
  const [weather, setWeather] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const fetchWeather = async (search: Search) => {
    const appId = import.meta.env.VITE_API_KEY;
    setWeather(initialState);
    setNotFound(false);
    setLoading(true);
    try {
      const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${appId}`;
      const { data: geoData } = await axios.get(geoUrl);

      // Comprobar si existe
      if (!geoData.length) {
        setNotFound(true);
        return;
      }

      const lat = geoData[0].lat;
      const lon = geoData[0].lon;

      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appId}`;

      // Castear el type
      // const { data: weatherData } = await axios.get<Weather>(weatherUrl);
      // console.log(weatherData.main.temp);

      // Type Guards o Assertion
      // const { data: weatherData } = await axios.get(weatherUrl);
      // const result = isWeatherResponse(weatherData);
      // if (result) {
      //   console.log("Respuesta correcta");
      // } else console.log("Respuesta malformada");

      // Zod
      const { data: weatherData } = await axios.get(weatherUrl);
      const result = Weather.safeParse(weatherData); // Similar a la comprobacion de los Type Guards
      if (result.success) {
        // Regresa todo parseado en result.data segun el esquema
        // Sin importar que la API te mande mas datos como respuesta
        setWeather(result.data);
      } else console.log("Respuesta malformada");

      // Valibot
      // const { data: weatherData } = await axios.get(weatherUrl);
      // const result = parse(WeatherSchema, weatherData);
      // if (result) {
      //   console.log(result.name);
      // }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const hasWeatherData = useMemo(() => weather.name, [weather]);

  return {
    weather,
    loading,
    notFound,
    fetchWeather,
    hasWeatherData,
  };
}
