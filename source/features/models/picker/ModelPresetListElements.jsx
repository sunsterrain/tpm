export function PresetModelIcon({ overlapping, ...props }) {
  return <span className={overlapping ? "-ms-2" : ""} {...props} />;
}
