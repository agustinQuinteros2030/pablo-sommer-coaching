export function Logo() {
  return (
    <span className="group inline-flex items-center gap-2">

      <img
        src="/ps.svg"
        alt=""
        width={48}
        height={48}
        className="shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110"
      />

      <span className="text-xs leading-tight font-extrabold tracking-wide uppercase">

        Pablo Sommer

        <span className="mt-1 block font-medium tracking-widest text-muted">
          Coaching
        </span>

      </span>

    </span>
  )
}