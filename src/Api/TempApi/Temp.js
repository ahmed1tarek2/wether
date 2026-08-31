import { useQuery } from "@tanstack/react-query";
import { AxiosTemp } from "./AxiosTemp";

export const useGetTep = ({ latitude, longitude }) => {
  return useQuery({
    queryKey: ["Temp", latitude, longitude],
    queryFn: async () => {
      const response = await AxiosTemp.get("/forecast", {
        params: {
          latitude,
          longitude,

          current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "wind_speed_10m",
            "precipitation",
          ].join(","),

          hourly: ["temperature_2m"].join(","),

          daily: ["temperature_2m_max", "temperature_2m_min"].join(","),

          timezone: "auto",
        },
      });
      console.log(response.data)
      return response.data;
    },
    enabled: !!latitude && !!longitude,
  });
};
