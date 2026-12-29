import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function CustomLicenseReminderBuyButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="space1"
      focusRing
      scale="sm"
      padding="md"
      border
      tone="white"
      line="transparent"
      fill="greenStrong"
      shadow="sm"
      className="hover:bg-green-700 focus:ring-green-500 disabled:bg-gray-500"
      {...props}
    />
  );
}
