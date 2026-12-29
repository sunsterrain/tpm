import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function StoreInstallButton(props: ButtonProps) {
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
