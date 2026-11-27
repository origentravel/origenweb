interface SeedDividerProps {
  className?: string;
}

export function SeedDivider({ className = "my-12" }: SeedDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 bg-brand-sand/40 md:w-28" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/isotipo-semilla.svg"
        alt=""
        width={20}
        height={27}
        className="h-6 w-5 opacity-80"
      />
      <span className="h-px w-16 bg-brand-sand/40 md:w-28" />
    </div>
  );
}

export function SeedBullet({ className = "h-5 w-4" }: { className?: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/brand/isotipo-semilla.svg"
      alt=""
      aria-hidden="true"
      className={`shrink-0 opacity-85 ${className}`}
    />
  );
}
