"use client";

import { useState } from "react";
import Image from "next/image";

const OPTIMIZED_IMAGE_PATH = /^\/(?:media\/|aboutMe\/[^/]+\.webp$)/;

export default function SmartImage({ src, alt, width, height, priority, unoptimized, ...props }) {
  const [failedPreview, setFailedPreview] = useState(null);
  const canOptimize = typeof src === "string" && OPTIMIZED_IMAGE_PATH.test(src);

  return (
    <Image
      {...props}
      style={{ backgroundColor: "var(--paper)", ...props.style }}
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized={unoptimized || !canOptimize || failedPreview === src}
      onError={canOptimize && !unoptimized && failedPreview !== src ? () => setFailedPreview(src) : undefined}
    />
  );
}
