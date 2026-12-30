type Props = {
  label: string
}

export const Badge = ({ label }: Props) => (
  <p className="w-fit rounded-full border border-primary px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-primary">
    {label}
  </p>
)
