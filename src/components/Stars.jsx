export default function Stars({ rating, max = 5 }) {
  const slots = Array.from({ length: max }, (_, i) => {
    const fill = Math.max(0, Math.min(1, rating - i)) * 100;
    return fill;
  });
  return (
    <span className="stars" aria-label={`${rating} out of ${max}`}>
      {slots.map((fill, i) => (
        <span key={i} className="star" style={{ '--fill': `${fill}%` }} />
      ))}
    </span>
  );
}
