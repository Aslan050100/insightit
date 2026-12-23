/** Marks sample entries (`placeholder: true` in reviews.json). */
export function PlaceholderBadge({ label }: { label: string }) {
  return (
    <span className="gradient-accent absolute left-3 top-3 z-10 rounded-full px-2.5 py-0.5 text-xs font-semibold text-accent-fg">
      {label}
    </span>
  );
}
