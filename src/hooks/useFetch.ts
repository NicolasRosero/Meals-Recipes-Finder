import axios from "axios";
import { useState } from "react";

export default function useFetch<T>() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<T>();

  const fetch = (url: string) => {
    setLoading(true);

    axios.get(url)
      .then(({data}) => setData(data.meals[0]))
      .catch((error) => {
        console.error('Ha ocurrido un error al consultar el plato', error);
        setLoading(false);
      })
      .finally(() => setLoading(false));
  };

  return {
    loading,
    data,
    fetch
  };
}