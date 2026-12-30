import { useI18n } from "@/components/i18n/I18nProvider";

/** Étiquette posée sur la photo d'une carte */
const PhotoBadge = ({ label }: { label: string }) => {
  const { t } = useI18n();
  return (
    <span className="absolute start-3 top-3 z-10 rounded-md bg-primary px-2.5 py-1 font-body text-xs font-semibold text-ink">
      {t(label)}
    </span>
  );
};

export default PhotoBadge;
