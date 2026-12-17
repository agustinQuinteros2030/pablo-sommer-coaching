export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">

      <span
        aria-hidden="true"
        className="font-display text-4xl leading-none tracking-tighter italic"
      >
        P<span className="text-primary">S</span>
      </span>

      <span className="text-xs leading-tight font-bold tracking-wider uppercase">
        Pablo Sommer

        <span className="block font-medium text-muted">
          Coaching
        </span>
      </span>

    </span>
  )
}