import axios from "axios";
import { useEffect, useState } from "react";

export default function useHttpData<T, R>(url: string, keyName: keyof R) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    const { signal } = controller;

    setLoading(true);

    axios.get<R>(url, { signal })
      .then(({ data: respData }) => {
        if(!ignore) {
          const arrayData = respData[keyName] as T[];
          setData(arrayData);
        }
      })
      .finally(() => {
        if(!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [url, keyName]);

  return { data, loading, setData, setLoading };
}