import { useState, useEffect, useCallback } from 'react';

const useFetch = (url: string, options = {}) => {
  const [data, setData] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setPending(true);
    try {
      const response = await fetch(url, { ...options });
      if (!response.ok) throw new Error(response.statusText);
      const result = await response.json();
      setData(result);
      setError(null);
      setPending(false);
    } catch (error) {
      setError(`${error}. Some error occured.`);
      setPending(false);
    }
  }, [url, options]);

  useEffect(() => {
    fetchData();
  }, [url, fetchData]);

  return { data, error, pending };
};

export default useFetch;
