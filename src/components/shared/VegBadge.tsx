export default function VegBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-4 h-4 border-2 border-veg rounded-[2px] ${className}`}
      title="100% Pure Veg"
      aria-label="Pure Vegetarian"
    >
      <span className="w-2 h-2 bg-veg rounded-full" />
    </span>
  );
}
