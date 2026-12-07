export default function SectionDivider({ tone = "light" }) {
  return <div className={`section-divider divider-${tone}`} aria-hidden="true" />;
}
