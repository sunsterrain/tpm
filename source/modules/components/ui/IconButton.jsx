import { Button } from "./Button.jsx";

// A button that holds only an icon.
// Every other prop goes to Button.
export function IconButton({ padding = "iconMd", ...props }) {
  return <Button padding={padding} {...props} />;
}
