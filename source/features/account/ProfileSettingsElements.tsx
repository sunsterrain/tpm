import { Button } from "../../shared/ui/Button.tsx";
import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ProfileSettingDeselectProfileButton(props: ButtonProps) {
  return (
    <Button
      tone="positive"
      rounded="full"
      padding="iconMd"
      position="absolute"
      layer="10"
      outlineColor="blue"
      edge="top2"
      pull="2"
      className="end-2 hover:text-green-700 dark:hover:text-green-300"
      {...props}
    />
  );
}

export function ProfileSettingSelectProfileButton(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      layout="rowCenter"
      gap="2"
      fullWidth
      transition="all"
      box="square"
      cursor="pointer"
      border
      overflowHidden
      outlineOffset
      ring
      line="slate"
      group
      outlineColor="blue"
      outlineWidth="2"
      fullHeight
      className="hover:bg-slate-900/5 dark:hover:bg-white/5"
      {...props}
    />
  );
}

export function ProfileKeyNotice(props: TextProps) {
  return (
    <Paragraph
      tone="strong"
      scale="sm"
      weight="semibold"
      layout="row"
      gap="1"
      fullWidth
      justify="center"
      {...props}
    />
  );
}

export function ProfileKeyIcon(props: ComponentProps<typeof KeyVerticalIcon>) {
  return (
    <KeyVerticalIcon
      className="rotate-45 h-4 w-4 text-orange-600 dark:text-orange-400"
      {...props}
    />
  );
}

export function ProfileSettingEditProfileButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="rowCenter"
      transition="colors"
      box="square"
      outlineOffset
      ring
      hoverFill="glassSoft"
      h="9"
      outlineColor="blue"
      outlineWidth="2"
      {...props}
    />
  );
}

export function SureText(props: TextProps) {
  return (
    <Text
      tone="error"
      className="dark:text-red-400"
      weight="semibold"
      extraClassName="hover:underline"
      {...props}
    />
  );
}

export function ProfileSettingAddProfileButton(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      layout="rowCenter"
      gap="2"
      fullWidth
      transition="all"
      box="square"
      cursor="pointer"
      border
      line="blueStrong"
      group
      className="border-dashed dark:border-blue-400 hover:bg-slate-900/5 dark:hover:bg-white/5"
      {...props}
    />
  );
}
