export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] items-center justify-center">
      <span aria-hidden="true" className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="pulse-node size-3 rounded-full bg-blue" style={{ animationDelay: `${i * 0.3}s`, animationDuration: "1.1s" }} />
        ))}
      </span>
      <span className="sr-only">Loading</span>
    </div>
  );
}
