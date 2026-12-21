export function MatchHighlight(props) {
  return <span className="bg-yellow-100" {...props} />;
}
export function ScreenReaderOnly(props) {
  return <span className="sr-only" {...props} />;
}
export function MediumText(props) {
  return <span className="font-medium" {...props} />;
}
export function RedText(props) {
  return <span className="text-red-500" {...props} />;
}
export function SmallText(props) {
  return <span className="text-sm" {...props} />;
}
export function SemiboldText(props) {
  return <span className="font-semibold" {...props} />;
}
export function FaintSlateText(props) {
  return <span className="text-slate-400 dark:text-slate-500" {...props} />;
}
export function ItalicGrayBlock(props) {
  return <div className="text-gray-500 italic" {...props} />;
}
export function FaintGrayText(props) {
  return <span className="text-gray-400 dark:text-gray-500" {...props} />;
}
export function ItalicGrayText(props) {
  return <span className="text-gray-500 italic" {...props} />;
}
export function DesktopOnlyText(props) {
  return <span className="hidden sm:inline" {...props} />;
}
export function GreenText(props) {
  return <span className="text-green-600" {...props} />;
}
export function MobileOnlyText(props) {
  return <span className="sm:hidden" {...props} />;
}
