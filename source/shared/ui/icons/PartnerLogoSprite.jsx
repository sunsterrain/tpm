import { SpriteImage } from "../../../i18n/SiteLocaleHook.jsx";

export function PartnerLogoSprite(props) {
  return (
    <SpriteImage
      className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
      {...props}
    />
  );
}
