'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const DEFAULT_VIDEO = 'https://www.youtube.com/watch?v=V1RPi2MYptM';

const getYoutubeId = (src: string) =>
  src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/)?.[1];

/** Vidéo de présentation, à taille fixe. L'adresse se règle dans l'administration. */
export const VideoSection = () => {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchVideo() {
      let value = DEFAULT_VIDEO;
      try {
        const res = await fetch('/api/settings?key=videoSrc');
        const json = res.ok ? await res.json() : null;
        if (typeof json?.value === 'string' && json.value.trim() !== '') value = json.value;
      } catch {}
      if (!cancelled) setSrc(value);
    }
    fetchVideo();
    return () => {
      cancelled = true;
    };
  }, []);

  const youtubeId = src ? getYoutubeId(src) : undefined;

  return (
    <section className="relative w-full overflow-hidden px-4 py-16 md:px-10 md:py-28">
      <Image src="/images/jardin_illustration.png" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/10" />
      {/* Cadre vertical : les vidéos de la chaîne sont au format 9:16 */}
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-2xl bg-black shadow-2xl">
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
            title="Vidéo de présentation VisitMakkah"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : src ? (
          <video src={src} controls playsInline preload="metadata" className="h-full w-full object-contain" />
        ) : null}
      </div>
    </section>
  );
};
