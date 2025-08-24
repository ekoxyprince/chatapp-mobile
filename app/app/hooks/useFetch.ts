import { useQuery } from "@tanstack/react-query";
import RestApi from "../services/rest-api";

export default function (
  path: string,
  key: string,
  token?: string,
  baseURL?: string
) {
  const restApi = new RestApi(baseURL);
  return useQuery({
    queryKey: [key],
    queryFn: () => {
      return restApi
        .fetch(path, {
          headers: {
            authorization: `Bearer ${token}`,
          },
        })
        .then((res) => res.data);
    },
  });
}
