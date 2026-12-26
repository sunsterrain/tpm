export function EditorToolbarArea({ concealed, ...props }) {
  return <div className={concealed ? "invisible" : undefined} {...props} />;
}
