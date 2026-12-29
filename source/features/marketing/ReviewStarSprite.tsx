import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import type { ComponentProps } from "react";

export function ReviewStarSprite(
  props: WithDefaults<ComponentProps<typeof SpriteImage>, "className">,
) {
  return <SpriteImage className="block h-5 w-5 shrink-0 object-contain" {...props} />;
}
