import { Fragment, type ReactNode } from 'react'

/** Place des éléments dans un texte déjà traduit : rich("J'accepte les {cgv}", { cgv: <Link …/> }) */
export const rich = (text: string, nodes: Record<string, ReactNode>) =>
  text.split(/\{(\w+)\}/).map((part, index) => <Fragment key={index}>{index % 2 ? nodes[part] : part}</Fragment>)
