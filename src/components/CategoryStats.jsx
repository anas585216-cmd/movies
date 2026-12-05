export function CategoryStats({ movies }) {
  if (!Array.isArray(movies) || movies.length === 0) {
    return <p className="quiet">Genre counts show up here after the shows load.</p>;
  }

  const counts = {};
  movies.forEach((movie) => {
    movie.genres.forEach((genre) => {
      counts[genre] = (counts[genre] || 0) + 1;
    });
  });

  return (
    <div className="sorts" aria-label="Genre counts">
      {Object.entries(counts)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([genre, count]) => (
          <span className="chip" key={genre}>
            {genre} {count}
          </span>
        ))}
    </div>
  );
}
