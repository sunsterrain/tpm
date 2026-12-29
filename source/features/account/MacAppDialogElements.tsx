import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function MacAppDownloadLink(props: TextProps) {
  return (
    <Anchor
      layout="inlineRow"
      tone="white"
      scale="sm"
      weight="medium"
      rounded="md"
      px="4"
      py="2"
      fill="accent"
      line="transparent"
      border
      shadow="sm"
      className="hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
      {...props}
    />
  );
}

export function MacAppDismissButton(props: ButtonProps) {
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
      shadow="sm"
      hoverFill="grayDeep"
      focusRingColor="gray"
      className="bg-gray-600 disabled:bg-gray-500"
      {...props}
    />
  );
}
