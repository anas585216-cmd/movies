import { useEffect, useState } from "react";
import { loadCatalog } from "./loadCatalog";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    loadCatalog()
      .then((catalog) => {
        if (active) setProducts(catalog);
      })
      .catch((requestError) => {
        if (active) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Could not load the show catalog."
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { products, setProducts, error, setError };
}
