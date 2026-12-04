export default function PlayerAvatar({ name = '', src, size = 44 }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'P';

  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary"
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt={name || 'Player'} className="h-full w-full object-cover" />
      ) : (
        <span className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">{initials}</span>
      )}
    </div>
  );
}