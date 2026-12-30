'use client'

import NextLink from 'next/link'
import type { ComponentProps } from 'react'
import { useI18n } from './I18nProvider'

type Props = Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string }

/** Lien interne qui reste dans la langue du visiteur */
export default function Link({ href, ...props }: Props) {
  return <NextLink href={useI18n().path(href)} {...props} />
}
