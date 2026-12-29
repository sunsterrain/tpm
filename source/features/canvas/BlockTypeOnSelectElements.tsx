import { Button } from "../../shared/ui/Button.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function TextStyleMenuButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      focusOutline="blueStrong"
      layout="row"
      tone="grayStrong"
      rounded="lg"
      gap="1"
      fadedWhenDisabled
      h="7"
      px="1.5"
      className="enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
      {...props}
    />
  );
}

export function BlockTypeSymbol(props: TextProps) {
  return <Text w="5" layout="center" scale="sm" weight="medium" {...props} />;
}

export function BlockTypeOptionButton(props: ButtonProps) {
  return (
    <Button
      rounded="sm"
      layout="rowBetween"
      fullWidth
      padding="chip"
      align="start"
      focusRow="gray"
      gap="3"
      py="1.5"
      {...props}
    />
  );
}
