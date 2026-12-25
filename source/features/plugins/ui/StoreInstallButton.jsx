import { Button } from "../../../shared/ui/Button.jsx";

export function StoreInstallButton(props) {
  return (
    <Button
      mutedWhenDisabled
      rounded="lg"
      weight="semibold"
      layout="rowCenter"
      gap="2"
      scale="sm"
      padding="narrow"
      border
      variant="toolbar"
      line="slateDeep"
      h="9"
      className="dark:text-white"
      {...props}
    />
  );
}
