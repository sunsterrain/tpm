import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

export function ProviderSettingsProviderSelectButton(props: ButtonProps) {
  return (
    <Button
      data-element-id="provider-settings-provider-select-button"
      className="flex items-center gap-2 p-2 whitespace-nowrap flex-1 outline-none"
      {...props}
    />
  );
}
