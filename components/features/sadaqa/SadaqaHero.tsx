import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  title: string;
  description: string;
  price: string;
  unit?: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  imageNote?: string;
  /** Photo en hauteur : cadre plus haut et plus étroit, pour la montrer presque en entier */
  tallImage?: boolean;
};

const SadaqaHero = ({ label, title, description, price, unit, image, imageAlt, imageClassName, imageNote, tallImage = false }: Props) => (
  <section className="relative w-full overflow-hidden bg-[#15131B] pt-20 font-body text-white">
    <div className={cn("relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-center px-4 md:px-10 xl:px-0", tallImage ? "lg:min-h-[620px] 2xl:min-h-[700px]" : "lg:min-h-[520px]")}>
      <div className="flex flex-col items-start gap-5 py-12 lg:max-w-[480px]">
        <p className="rounded-full border border-primary/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-primary sm:text-xs">
          {label}
        </p>
        <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
        <p className="text-base leading-relaxed text-white/90 sm:text-lg">{description}</p>
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-display text-4xl font-extrabold text-primary sm:text-5xl">{price}</span>
          {unit && <span className="text-sm font-medium sm:text-base">{unit}</span>}
        </p>
        <a href="#commander" className="inline-flex h-12 items-center rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/85">
          Offrir ma sadaqa
        </a>
      </div>
    </div>

    {/* Sous le texte sur mobile, à droite et fondue vers la gauche sur grand écran */}
    <div className={cn(
        "relative w-full lg:absolute lg:bottom-0 lg:right-0 lg:top-20 lg:h-auto lg:w-[54%]",
        tallImage
          ? "aspect-[1121/1080] max-h-[760px] lg:aspect-auto lg:max-h-none lg:max-w-[650px] 2xl:max-w-[760px]"
          : "h-[340px] sm:h-[460px]"
      )}>
      <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 54vw, 100vw" className={cn("object-cover", imageClassName)} />
      <div className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-[#15131B] to-transparent lg:hidden" />
      <div className={cn("absolute inset-y-0 -left-0.5 hidden bg-linear-to-r from-[#15131B] from-5% to-transparent lg:block", tallImage ? "w-[24%] via-[#15131B]/50" : "w-[40%] via-[#15131B]/70")} />
      {imageNote && (
        <p className="absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-1 text-xs font-medium">{imageNote}</p>
      )}
    </div>
  </section>
);

export default SadaqaHero;
