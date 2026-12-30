// Textes propres à chaque sadaqa ; le prix, le nom et la description viennent de la base.
export const FEATURED_SADAQA = "dpt-de-pack-deau-dans-les-mosques-du-territoire-sacr";

export const sadaqaContent = {
  [FEATURED_SADAQA]: {
    label: "Sadaqa · Makkah",
    title: "Offrez de l’eau à\u00a0Makkah",
    description: "Un carton de 40 bouteilles d’eau, déposé à la mosquée à Makkah, en votre nom ou au nom d’un proche.",
    unit: "le carton de 40 bouteilles",
    quantityLabel: "Nombre de cartons",
    contains: { count: 40, label: "bouteilles d’eau" },
    lastStep: "Nous déposons l’eau à la mosquée, à Makkah.",
    image: "/images/sadaqa_eau.jpg",
    imageAlt: "Un homme tenant une bouteille d’eau, la main sur l’épaule d’un garçon souriant",
    imageClassName: "object-[50%_5%]",
    imageNote: "Photo d’illustration",
    tallImage: true,
    value: {
      hadith: "Sa’d ibn ‘Ubada, dont la mère était décédée, demanda au Prophète ﷺ quelle aumône était la meilleure. Il répondit : l’eau.",
      source: "Rapporté par Abû Dâwûd et an-Nasâ’î.",
      text: "Participez à désaltérer les fidèles et les pèlerins, et demandez à Allah d’accepter votre sadaqa.",
    },
  },
  "omra-badal": {
    description: "Une Omra accomplie en faveur d’une personne décédée, ou vivante mais incapable de la faire elle-même.",
    unit: "la Omra",
    quantityLabel: "Nombre de Omra",
    lastStep: "La Omra est accomplie au nom de la personne choisie.",
    // La Omra Badal se fait toujours pour quelqu'un d'autre
    forOthersOnly: true,
    image: "/images/formule_tawaf.jpg",
    imageAlt: "Les pèlerins autour de la Kaaba",
    imageClassName: "object-[50%_64%]",
  },
  "sacrifice-de-mouton": {
    description: "Pour l’Aïd, la akika ou une sadaqa : la viande est distribuée à des nécessiteux.",
    unit: "le mouton",
    quantityLabel: "Nombre de moutons",
    lastStep: "Le sacrifice est fait et la viande distribuée. Une vidéo est possible sur demande.",
  },
  "sadaqa-jariya": {
    description: "Une aumône continue, dont les récompenses durent dans le temps.",
    unit: "la chaise roulante",
    quantityLabel: "Nombre de chaises roulantes",
    lastStep: "Nous nous occupons de la chaise roulante sur place.",
    image: "/images/sadaqa_fauteuil.jpg",
    imageAlt: "Un fauteuil roulant sur le marbre d’une mosquée",
    imageNote: "Image d’illustration",
  },
  "depot-de-coran-a-la-mosquee-sacree": {
    description: "Un Coran déposé à la Mosquée Sacrée, pour vous, pour un défunt ou pour un proche.",
    unit: "le Coran",
    quantityLabel: "Nombre de Corans",
    lastStep: "Nous déposons le Coran à la Mosquée Sacrée.",
    image: "/images/sadaqa_coran.jpg",
    imageAlt: "Trois Corans posés devant une balustrade dorée",
    imageClassName: "object-[50%_80%]",
  },
};
