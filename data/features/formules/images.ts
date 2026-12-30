export type FormuleImage = { src: string; alt: string; className?: string };

const medine: FormuleImage = {
  src: "/images/formule_medine.jpg",
  alt: "La mosquée du Prophète et son dôme vert à Médine",
  className: "object-[50%_66%]",
};
const kaabaNuit: FormuleImage = { src: "/images/formule_kaaba_nuit.jpg", alt: "La Kaaba de nuit", className: "object-[60%_35%]" };
const kaabaCiel: FormuleImage = { src: "/images/formule_kaaba_ciel.jpg", alt: "La Kaaba sous le ciel de La Mecque" };
const makkahTour: FormuleImage = {
  src: "/images/formule_makkah_tour.jpg",
  alt: "Un minaret et la tour de l'horloge à La Mecque",
  className: "object-[50%_42%]",
};
const tawaf: FormuleImage = {
  src: "/images/formule_tawaf.jpg",
  alt: "Les pèlerins autour de la Kaaba",
  className: "object-[50%_64%]",
};

// Vraies photos par formule ; une formule absente d'ici garde l'image de la base
const formuleImages: Record<string, FormuleImage> = {
  "formule-premium-makkah-medine": kaabaNuit,
  "formule-complete-makkah": kaabaCiel,
  "formule-standart-accompagnement-omra": tawaf,
  "formule-complete-medine": medine,
};

export const getFormuleImage = (slug: string): FormuleImage | undefined => formuleImages[slug];

// La première occupe toute la hauteur du montage
export const premiumImages = [kaabaNuit, medine, makkahTour];
