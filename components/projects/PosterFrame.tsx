"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Live-demo iframe with a static poster screenshot on top, so visitors never
 * see an empty browser frame while the external site loads. The poster fades
 * out once the iframe fires onLoad.
 */
export function PosterFrame({
  src,
  poster,
  title,
}: {
  src: string;
  poster: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        // brief hold after load so the iframe has painted before the poster fades
        onLoad={() => setTimeout(() => setLoaded(true), 900)}
      />
      <Image
        src={poster}
        alt=""
        fill
        sizes="(max-width: 820px) 100vw, 720px"
        className={`poster-frame${loaded ? " poster-frame--hidden" : ""}`}
      />
    </>
  );
}
