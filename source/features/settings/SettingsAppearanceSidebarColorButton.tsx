import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function SettingsAppearanceSidebarColorButton(props: ButtonProps) {
  return (
    <Button
      ringLine="gray"
      box="10"
      rounded="lg"
      layout="block"
      className="border-0 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600"
      {...props}
    />
  );
}
