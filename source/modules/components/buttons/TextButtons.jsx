export function LinkButton(props) {
  return (
    <button
      className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
      {...props}
    />
  );
}
export function UnderlineButton(props) {
  return <button className="text-blue-500 hover:underline" {...props} />;
}
export function TextButton(props) {
  return (
    <button
      className="hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400"
      {...props}
    />
  );
}
export function UnderlineButtonXs(props) {
  return (
    <button className="text-blue-500 hover:underline text-xs" {...props} />
  );
}
export function LinkButtonSmall(props) {
  return (
    <button
      className="text-blue-500 font-semibold hover:underline text-sm"
      {...props}
    />
  );
}
export function SubtleTextButton(props) {
  return (
    <button
      className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:underline"
      {...props}
    />
  );
}
export function LinkIconButton(props) {
  return <button className="text-blue-500 flex-shrink-0" {...props} />;
}
