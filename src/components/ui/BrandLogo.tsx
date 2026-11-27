interface BrandLogoProps {
  variant?: "positivo" | "negativo";
  customSrc?: string;
  alt?: string;
  className?: string;
}

export function BrandLogo({
  variant = "positivo",
  customSrc,
  alt = "Origen Travel Colombia",
  className = "h-11 w-auto min-w-[100px]",
}: BrandLogoProps) {
  const src =
    customSrc ||
    (variant === "negativo"
      ? "/brand/logo-negativo.svg"
      : "/brand/logo-positivo.svg");

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img src={src} alt={alt} className={className} />
  );
}
