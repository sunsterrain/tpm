import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { ComponentProps } from "react";

export function PlayRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" wrapItems fullWidth group {...props} />;
}

export function InMessagePlayButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      tone="strong"
      line="slateDeep"
      slateOutline
      rounded="lg"
      weight="semibold"
      transition="all"
      scale="sm"
      align="center"
      border
      gapX="1.5"
      ps="2.5"
      h="9"
      leading="5"
      className="dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 tts-play-button pe-3.5"
      {...props}
    />
  );
}

export function AudioControlSettingsButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      slateOutline
      rounded="lg"
      layout="inlineCenter"
      box="9"
      className="focus-visible:outline-offset-4 group-hover:inline-flex sm:hidden"
      {...props}
    />
  );
}
