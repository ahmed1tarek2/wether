import { useQuery } from "@tanstack/react-query";
import { AxiosGeo } from "./AxiosGeo";

export const useGetGeo = ({ name }) => {
  return useQuery({
    queryKey: ["Geographical", name],
    queryFn: async () => {
      const response = await AxiosGeo.get("/search", {
        params: {
          name,
        },
      });
      console.log(response.data.results);
      return response.data.results;
    },
    enabled: !!name, // ماينفذش الكويري إلا لو فيه اسم فعلاً
  });
};
