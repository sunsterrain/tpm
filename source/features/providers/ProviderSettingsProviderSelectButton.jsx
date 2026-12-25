import { Button } from "../../shared/ui/Button.jsx";

export function ProviderSettingsProviderSelectButton(props) {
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
