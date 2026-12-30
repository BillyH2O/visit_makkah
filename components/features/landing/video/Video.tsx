'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useI18n } from '@/components/i18n/I18nProvider';
import Link from '@/components/i18n/Link';
import { aboutData } from '@/data/features/landing/about';

const DEFAULT_VIDEO = 'https://www.youtube.com/watch?v=V1RPi2MYptM';

const getYoutubeId = (src: string) =>
  src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/)?.[1];

/** Qui nous sommes, à côté de la vidéo de présentation, à taille fixe. L'adresse se règle dans l'administration. */
export const VideoSection = () => {
  const { t, html } = useI18n();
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
    <section id="about-us" className="relative w-full scroll-mt-20 overflow-hidden bg-ink px-5 py-14 font-body text-white md:px-16 md:py-20 xl:px-24">
      <Image src="/images/jardin_illustration.png" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div>
        <h2 className="font-display text-3xl font-bold leading-tight md:text-[2.5rem]">{t(aboutData.title)}</h2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-white/90 md:text-lg [&_strong]:text-white">
          {aboutData.content.map(({ text }) => (
            <p key={text} dangerouslySetInnerHTML={{ __html: html(text) }} />
          ))}
        </div>
        <Link href="/contact" className="mt-7 inline-flex h-12 items-center rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/85">
          {t("Nous contacter")}
        </Link>
      </div>
      {/* Cadre vertical : les vidéos de la chaîne sont au format 9:16 */}
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-2xl bg-black shadow-2xl">
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
            title={t("Vidéo de présentation VisitMakkah")}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : src ? (
          <video src={src} controls playsInline preload="metadata" className="h-full w-full object-contain" />
        ) : null}
      </div>
      </div>
    </section>
  );
};
