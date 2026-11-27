"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

interface BrandImageProps extends ImageProps {
  spinnerSize?: "sm" | "md" | "lg";
  loaderBgClassName?: string;
}

const SIZE_CLASSES: Record<
  NonNullable<BrandImageProps["spinnerSize"]>,
  { wrapper: string; icon: string }
> = {
  sm: { wrapper: "p-1.5", icon: "h-4 w-4" },
  md: { wrapper: "p-2.5", icon: "h-7 w-7" },
  lg: { wrapper: "p-3.5", icon: "h-9 w-9" },
};

export function BrandImage({
  spinnerSize = "md",
  loaderBgClassName = "bg-brand-sand/15",
  className = "",
  onLoad,
  onError,
  alt,
  ...props
}: BrandImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  const sizeStyle = SIZE_CLASSES[spinnerSize];

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[5] flex items-center justify-center transition-opacity duration-300 ${loaderBgClassName}`}
        >
          <div
            className={`rounded-full bg-brand-canvas/90 shadow-xs ring-1 ring-brand-sand/45 ${sizeStyle.wrapper}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/isotipo-semilla.svg"
              alt=""
              className={`animate-[spin_2.4s_linear_infinite] ${sizeStyle.icon}`}
            />
          </div>
        </div>
      )}

      <Image
        ref={imgRef}
        alt={alt}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        {...props}
      />
    </>
  );
}
