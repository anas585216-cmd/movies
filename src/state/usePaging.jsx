import { useEffect, useState } from "react";
import { PAGE_SIZE } from "../content/pageSize";

export function usePaging(items) {
  const [page, setPage] = useState(1);
  const list = Array.isArray(items) ? items : [];
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));

  useEffect(() => {
    setPage((current) => Math.min(current, pageCount));
  }, [pageCount, list.length]);

  const start = (page - 1) * PAGE_SIZE;
  const rows = list.slice(start, start + PAGE_SIZE);

  return {
    page,
    setPage,
    pageCount,
    rows,
  };
}
