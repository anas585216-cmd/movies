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
          const reason =
            requestError instanceof Error ? ` (${requestError.message})` : "";
          setError(
            `Could not load the live catalog from TVMaze. Sample shows are still available.${reason}`
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { products, setProducts, error, setError };
}
