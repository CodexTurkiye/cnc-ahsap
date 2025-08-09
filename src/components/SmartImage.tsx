"use client";

import Image from "next/image";
import { useState } from "react";
import PlaceholderImage from "@/components/PlaceholderImage";

type SmartImageProps = {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  aspect?: string; // Tailwind aspect utility, e.g., "aspect-[16/9]"
  priority?: boolean;
  fillParent?: boolean; // If true, the wrapper should already control size (h/w)
};

export default function SmartImage({
  src,
  alt,
  label,
  className = "",
  aspect = "aspect-[16/9]",
  priority = false,
  fillParent = false,
}: SmartImageProps) {
  const [errored, setErrored] = useState(false);

  const wrapperClass = fillParent
    ? `relative w-full h-full ${className}`
    : `relative w-full ${aspect} ${className}`;

  return (
    <div className={wrapperClass}>
      {!errored ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          onError={() => setErrored(true)}
        />
      ) : (
        <PlaceholderImage label={label ?? alt} className="absolute inset-0 h-full w-full" aspect={aspect} />
      )}
    </div>
  );
}


