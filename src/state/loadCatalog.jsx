export async function loadCatalog() {
  const response = await fetch("https://api.tvmaze.com/shows");

  if (!response.ok) {
    throw new Error(`Could not load shows (HTTP ${response.status}).`);
  }

  const shows = await response.json();

  if (!Array.isArray(shows)) {
    throw new Error("The show API returned an unexpected response.");
  }

  return shows.slice(0, 100).map((show) => ({
    id: show.id,
    title: show.name || "Untitled",
    year: show.premiered ? show.premiered.slice(0, 4) : "—",
    genres: Array.isArray(show.genres) ? show.genres : [],
    rating: typeof show.rating?.average === "number" ? show.rating.average : "—",
    image: show.image?.medium || "",
    imageLarge: show.image?.original || show.image?.medium || "",
    summary: show.summary
      ? show.summary.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim()
      : "",
    runtime: show.runtime ? `${show.runtime} min` : "Runtime unknown",
    status: show.status || "Unknown",
    language: show.language || "Unknown",
  }));
}
