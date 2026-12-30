import { Badge } from "./Badge"

type Props = {
  label: string
  title: string
  text?: string
  warningText?: string
  darkMode?: boolean
  /** "h1" quand c'est le titre de la page */
  as?: "h1" | "h2"
}

export const SectionTitle = ({ label, title, text, warningText, darkMode = false, as: Heading = "h2" }: Props) => {
  const textColor = darkMode ? "text-white" : "text-black"

  return (
    <div className="relative flex w-full flex-col items-center text-center font-body">
      <Badge label={label} />
      <Heading className={`mt-5 max-w-3xl font-display text-3xl font-bold leading-tight md:text-[2.5rem] ${darkMode ? "text-white" : "text-ink"}`}>
        {title}
      </Heading>
      {text && <p className={`mt-3 max-w-2xl text-base leading-relaxed md:text-lg ${textColor}`}>{text}</p>}
      {warningText && <p className="mt-2 max-w-2xl text-sm text-stone-600">{warningText}</p>}
    </div>
  )
}
