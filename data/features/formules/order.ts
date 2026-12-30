import type { ProductDTO } from "@/types/product";

// Les formules à mettre en avant, dans l'ordre ; les autres suivent
const FIRST = ["formule-premium-makkah-medine", "formule-complete-makkah"];

const rank = ({ slug }: ProductDTO) => (FIRST.includes(slug) ? FIRST.indexOf(slug) : FIRST.length);

export const sortFormules = (products: ProductDTO[]) => [...products].sort((a, b) => rank(a) - rank(b));
