import { Button } from "../../../shared/ui/Button.jsx";

export function ExpandingRowButton(props) {
  return (
    <Button
      variant="ghost"
      layout="rowBetween"
      gap="2"
      transition="all"
      padding="slim"
      className="-mx-2 hover:rounded-lg"
      {...props}
    />
  );
}
