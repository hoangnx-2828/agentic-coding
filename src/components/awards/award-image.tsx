"use client";

import Image from "next/image";
import { useState } from "react";

type AwardImageProps = {
  src: string;
  alt: string;
};

export function AwardImage({ src, alt }: AwardImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex w-full max-w-[280px] items-center justify-center lg:max-w-[336px]">
      <Image
        src={hasError ? "/icons/logo.png" : src}
        alt={alt}
        width={336}
        height={336}
        className="h-auto w-full object-contain"
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  );
}
