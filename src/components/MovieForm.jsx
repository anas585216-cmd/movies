import { useState } from "react";

const EMPTY = {
  title: "",
  year: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError }) {
  const [draft, setDraft] = useState(EMPTY);

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function addMovie(event) {
    event.preventDefault();
    const rating =
      draft.rating.trim() === "" ? "—" : Number(draft.rating);

    if (typeof rating === "number" && Number.isNaN(rating)) {
      setError("Rating must be a number.");
      return;
    }

    const movie = {
      id: `local-${Date.now()}`,
      title: draft.title.trim(),
      year: draft.year.trim() || "—",
      genres: draft.genres
        .split(",")
        .map((genre) => genre.trim())
        .filter(Boolean),
      rating,
      image: draft.image.trim(),
      imageLarge: draft.image.trim(),
      summary: draft.summary.trim(),
      runtime: "Runtime unknown",
      status: "Added locally",
      language: "Unknown",
    };

    setMovies((current) => (Array.isArray(current) ? [...current, movie] : [movie]));
    setError("");
    setDraft(EMPTY);
  }

  return (
    <form className="panel" onSubmit={addMovie}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>
      <label>
        Title
        <input name="title" value={draft.title} onChange={updateField} required />
      </label>
      <label>
        Year
        <input name="year" value={draft.year} onChange={updateField} />
      </label>
      <label>
        Genres
        <input name="genres" value={draft.genres} onChange={updateField} placeholder="Drama, Crime" />
      </label>
      <label>
        Rating
        <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
      </label>
      <label>
        Poster URL
        <input name="image" value={draft.image} onChange={updateField} />
      </label>
      <label>
        Description
        <input name="summary" value={draft.summary} onChange={updateField} />
      </label>
      <button className="primary" type="submit">
        Add show
      </button>
    </form>
  );
}
