import axios from "axios";

export const AxiosTemp = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
});
