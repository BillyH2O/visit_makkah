import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Hauteur du texte replié, la même que max-h-36 / min-h-36
const FOLDED_HEIGHT = 144;

/** Texte de la carte : replié au-delà de quelques lignes, avec « Voir tout » pour l'ouvrir */
const CardDescription = ({ html, title }: { html: string; title: string }) => {
  const { t } = useI18n();
  const box = useRef<HTMLDivElement>(null);
  // isLong : dépasse la hauteur repliée. isCut : une partie est cachée à l'écran
  const [{ isLong, isCut }, setFit] = useState({ isLong: false, isCut: false });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = box.current;
    if (!element || open) return;
    const observer = new ResizeObserver(() =>
      setFit({
        isLong: element.scrollHeight > FOLDED_HEIGHT + 2,
        isCut: element.scrollHeight > element.clientHeight + 2,
      })
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [open, html]);

  return (
    <div className={cn("relative mt-2 flex-1", isLong && !open && "min-h-36")} data-open={open || undefined}>
      <div
        ref={box}
        className={cn(
          "text-sm leading-relaxed [&_li+li]:mt-1 [&_ul]:list-outside! [&_ul]:list-disc [&_ul]:ps-5 [&>*+p]:mt-2 [&>p+ul]:mt-1",
          // Les anciens textes espacent leurs blocs avec des <br> : les marges suffisent
          "[&>br+br]:hidden [&>p+br]:hidden [&>ul+br]:hidden [&>p>br:last-child]:hidden",
          // Replié, un texte long remplit toute la place libre de la carte
          !open && (isLong ? "absolute inset-0 overflow-hidden" : "max-h-36 overflow-hidden")
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {(isCut || open) && (
        <div className={cn(!open && "absolute inset-x-0 -bottom-px h-12 bg-linear-to-t from-white from-55% to-transparent pt-6")}>
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${t(open ? "Réduire" : "Voir tout")} : ${title}`}
            onClick={() => setOpen(!open)}
            className="flex h-6 cursor-pointer items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4"
          >
            {t(open ? "Réduire" : "Voir tout")}
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
};

export default CardDescription;
