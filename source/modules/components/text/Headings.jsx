export function StrongParagraph(props) {
  return (
    <p
      className="text-slate-900 dark:text-white font-semibold text-base"
      {...props}
    />
  );
}
export function SectionHeading(props) {
  return <h3 className="text-xl font-bold" {...props} />;
}
export function CenteredHeading(props) {
  return <h2 className="text-center text-xl font-bold" {...props} />;
}
export function LargeHeading(props) {
  return <h2 className="text-3xl font-bold" {...props} />;
}
export function CenteredSubheading(props) {
  return <h2 className="text-xl font-semibold text-center" {...props} />;
}
