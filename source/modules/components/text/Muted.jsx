export function GrayCaptionBlock(props) {
  return <div className="text-xs text-gray-500" {...props} />;
}
export function MutedInlineParagraph(props) {
  return (
    <p
      className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"
      {...props}
    />
  );
}
export function HintBlock(props) {
  return (
    <div
      className="text-xs text-slate-600 dark:text-slate-400 my-1"
      {...props}
    />
  );
}
export function MutedCaptionBlock(props) {
  return (
    <div className="text-xs text-slate-500 dark:text-slate-400" {...props} />
  );
}
export function MutedCaptionText(props) {
  return (
    <span className="text-xs text-slate-500 dark:text-slate-400" {...props} />
  );
}
export function MutedCaptionParagraph(props) {
  return (
    <p className="text-xs text-slate-500 dark:text-slate-400" {...props} />
  );
}
export function GrayCaption(props) {
  return <div className="text-gray-500 text-xs" {...props} />;
}
export function MutedSmallParagraph(props) {
  return (
    <p className="text-sm text-slate-500 dark:text-slate-400" {...props} />
  );
}
