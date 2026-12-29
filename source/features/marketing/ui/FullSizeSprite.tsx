import { SpriteImage } from "../../../i18n/SiteLocaleHook.tsx";
import type { ComponentProps } from "react";

export function FullSizeSprite(
  props: WithDefaults<ComponentProps<typeof SpriteImage>, "className">,
) {
  return <SpriteImage className="block w-full h-full" {...props} />;
}
