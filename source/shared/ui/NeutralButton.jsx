import { Button } from "./Button.jsx";

// A plain grey button with a hover background.
// Every other prop goes to Button, so spacing and size are props here too.
export function NeutralButton(props) {
  return <Button variant="neutral" {...props} />;
}
