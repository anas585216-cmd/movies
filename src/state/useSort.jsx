import { useMemo, useState } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");
  const list = Array.isArray(items) ? items : null;
  const sorted = useMemo(() => {
    if (!list) return list;

    return [...list].sort((left, right) => {
      if (key === "rating") {
        const leftRating = typeof left.rating === "number" ? left.rating : -1;
        const rightRating = typeof right.rating === "number" ? right.rating : -1;
        return rightRating - leftRating || left.title.localeCompare(right.title);
      }

      return left.title.localeCompare(right.title);
    });
  }, [list, key]);

  return { sorted, key, choose: setKey };
}
