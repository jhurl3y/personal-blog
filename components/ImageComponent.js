import { useState } from "react";
import Image from "next/image";

export default function ImageComponent({ src, alt, ...props }) {
  // A failed resize should only bypass the optimiser for that photograph.
  const [failedSrc, setFailedSrc] = useState(null);
  const original = failedSrc === src;

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      unoptimized={original}
      onError={original ? undefined : () => setFailedSrc(src)}
    />
  );
}
