import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function UpgradeOfferBadgeOpenButton(props: ButtonProps) {
  return (
    <Button
      layout="row"
      rounded="lg"
      gap="2"
      fullWidth
      transition="colors"
      scale="sm"
      padding="y2"
      align="start"
      border
      outlineOffset
      ring
      tone="white"
      shadow="lg"
      ps="2"
      pe="9"
      outlineColor="white"
      outlineWidth="2"
      className="border-pink-300/70 bg-gradient-to-r from-pink-700 to-red-700 shadow-red-500/25 hover:from-pink-800 hover:to-red-800"
      {...props}
    />
  );
}

export function UpgradeOfferBadgeCloseButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      box="7"
      insetTo="middle"
      rounded="md"
      transition="colors"
      position="absolute"
      ring
      tone="whiteSoft"
      outlineColor="white"
      outlineWidth="2"
      hoverTone="white"
      className="end-3 hover:bg-white/15"
      {...props}
    />
  );
}
