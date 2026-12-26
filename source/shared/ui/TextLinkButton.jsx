import { Button } from "./Button.jsx";

// A button that looks like a blue link.
// Every other prop goes to Button, so spacing and size are props here too.
export function TextLinkButton(props) {
  return <Button variant="textLink" {...props} />;
}
