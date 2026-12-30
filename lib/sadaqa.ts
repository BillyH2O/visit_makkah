export const DEDICATIONS = [
  { value: "self", label: "Moi-même", hint: "Une aumône accomplie avec votre propre intention." },
  { value: "living", label: "Une personne vivante", hint: "Un parent, un proche, un ami." },
  { value: "deceased", label: "Une personne décédée", hint: "Avec l’intention que la récompense lui parvienne." },
] as const;

export type Dedication = (typeof DEDICATIONS)[number]["value"];

export type SadaqaDetails = { dedication: Dedication; beneficiary: string; name: string; phone: string };

export const MAX_SADAQA_QUANTITY = 1000;

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Lit les informations de la commande, ou null si elles sont absentes ou incomplètes */
export function parseSadaqaDetails(value: unknown): SadaqaDetails | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const dedication = DEDICATIONS.find((d) => d.value === raw.dedication)?.value;
  const name = text(raw.name, 200);
  const phone = text(raw.phone, 40);
  const beneficiary = dedication === "self" ? "" : text(raw.beneficiary, 200);
  if (!dedication || !name || phone.length < 8 || (dedication !== "self" && !beneficiary)) return null;
  return { dedication, beneficiary, name, phone };
}

export function dedicationText({ dedication, beneficiary }: SadaqaDetails): string {
  const label = DEDICATIONS.find((d) => d.value === dedication)?.label ?? "";
  return beneficiary ? `${label} : ${beneficiary}` : label;
}
