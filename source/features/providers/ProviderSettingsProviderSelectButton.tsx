import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function ProviderSettingsProviderSelectButton(props: ButtonProps) {
  return (
    <Button
      data-element-id="provider-settings-provider-select-button"
      layout="row"
      gap="2"
      padding="iconMd"
      wrap="nowrap"
      grow
      className="outline-none"
      {...props}
    />
  );
}
