import { SpriteImage } from "../../../i18n/SiteLocaleHook.tsx";
import type { ComponentProps } from "react";

export function PartnerLogoSprite(
  props: WithDefaults<ComponentProps<typeof SpriteImage>, "className">,
) {
  return (
    <SpriteImage className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert" {...props} />
  );
}
