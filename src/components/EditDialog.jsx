import { useEffect, useState } from "react";

export function EditDialog({ movie, onClose, setMovies, setError }) {
  const [draft, setDraft] = useState({ title: "", rating: "", summary: "" });

  useEffect(() => {
    if (!movie) return;
    setDraft({
      title: movie.title,
      rating: movie.rating === "—" ? "" : String(movie.rating),
      summary: movie.summary,
    });
  }, [movie]);

  if (!movie) return null;

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function saveMovie(event) {
    event.preventDefault();
    const rating =
      draft.rating.trim() === "" ? "—" : Number(draft.rating);

    if (typeof rating === "number" && Number.isNaN(rating)) {
      setError("Rating must be a number.");
      return;
    }

    setMovies((current) =>
      Array.isArray(current)
        ? current.map((item) =>
            item.id === movie.id
              ? {
                  ...item,
                  title: draft.title.trim(),
                  rating,
                  summary: draft.summary.trim(),
                }
              : item
          )
        : current
    );
    setError("");
    onClose();
  }

  return (
    <div className="dialog-back" role="presentation" onClick={onClose}>
      <form
        className="dialog"
        role="dialog"
        aria-label="Edit show"
        onClick={(event) => event.stopPropagation()}
        onSubmit={saveMovie}
      >
        <p className="eyebrow">Update</p>
        <h2>{movie.title}</h2>
        <label>
          Title
          <input name="title" value={draft.title} onChange={updateField} required />
        </label>
        <label>
          Rating
          <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
        </label>
        <label>
          Description
          <input name="summary" value={draft.summary} onChange={updateField} />
        </label>
        <div className="dialog-actions">
          <button className="primary" type="submit">
            Save
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
