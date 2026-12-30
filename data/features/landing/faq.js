import { FREE_CANCELLATION_HOURS } from "@/lib/legal/company";

export const faqData = {
  text: {
    label: "FAQ",
    title: "Question - Réponse",
    text: "Nous avons rassemblé ici les réponses aux interrogations les plus fréquentes. Nous restons à votre disposition via l'onglet Contact."
  },
  faqs: [
    {
      question: "⏱ Quel est le délai d’obtention du visa ?",
      answer: `Pour les ressortissants de l'union européenne, la délivrance se fait immédiatement si tous les documents légaux sont conformes et valides.
Pour les ressortissants étrangers éligibles, vous devez compter un délai entre 3 et 15 jours ouvrés.`,
    },
    {
      question: "💳 Puis-je obtenir un remboursement en cas d’imprévu ?",
      answer: `Oui. Pour les formules et les services, vous êtes remboursé si vous annulez au moins ${FREE_CANCELLATION_HOURS} heures avant le début de la prestation.
Pour les réservations d'hôtel, ce sont les conditions d'annulation de l'hôtel qui s'appliquent. Pour les visas, les frais déjà engagés ne sont pas remboursés automatiquement.`,
    },
    {
      question: "🌴 Qu’est-ce que l’Omra et en quoi diffère-t-elle du Hajj ?",
      answer: `Le Hajj et la Omra s’effectuent au Masjid al Haram (la Mosquée Sacrée) à La Mecque en Arabie Saoudite, le premier lieu saint de l’Islam.

Le Hajj est comme chacun sait un des cinq piliers de l’Islam. Il est obligatoire pour chaque Musulman au moins une fois dans sa vie s’il en a la capacité physique et financière. On ne peut l’effectuer qu’à un moment précis de l’année.

Quant à la Omra, c’est une Sunna recommandée, voire obligatoire suivant certains avis. On peut l’accomplir à n’importe quel moment de l’année.

Le Hajj s’étend sur plusieurs jours et comporte beaucoup plus de rites que la Omra, qui se conclut en moins d’une journée. Les gens évoquent souvent le Hajj sous l’appellation “grand pèlerinage” et la Omra en tant que “petit pèlerinage”.`,
    },
    {
      question: "🕋 Faut-il avoir une expérience préalable pour participer à la Omra ?",
      answer: `Non, aucune expérience préalable n’est nécessaire pour accomplir l’Omra. Les rituels sont simples et guidés, et notre guide fournit un accompagnement complet, des explications détaillées et un guide religieux pour vous aider à accomplir chaque étape correctement.`,
    },
    {
      question: "✈️ Peut-on personnaliser son voyage (dates, hôtel, activités) ?",
      answer: `Oui, cela est tout à fait possible, nous pouvons organiser un accompagnement sur mesure avec des services supplémentaires.`,
    },
    {
      question: "🛡️ Proposez-vous des assurances voyage spécifiques pour l’Arabie Saoudite ?",
      answer: `Nous ne proposons pas d'assurance, mais cependant nous tenons à vous informer que dans le visa touriste, est compris une assurance voyage.`,
    },
    {
      question: "👨‍👩‍👧 Puis-je voyager en famille ?",
      answer: `Vous pouvez voyager en famille, si vous disposez des autorisations d'entrées du pays. Nous vous invitons avant de préparer un voyage hors agence de vous renseigner sur le site de l'ambassade de l'Arabie Saoudite https://saudiembassy.sa/ar/Pages/default.aspx`,
    },
    {
      question: "📹 Comment savoir si mon sacrifice a été effectué ?",
      answer: `A votre demande nous vous enverrons en vidéo la preuve du sacrifice.`,
    },
  ]
};
