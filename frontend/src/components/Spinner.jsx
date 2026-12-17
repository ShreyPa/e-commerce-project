export default function Spinner({ className = "" }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block size-6 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 ${className}`}
    />
  );
}
