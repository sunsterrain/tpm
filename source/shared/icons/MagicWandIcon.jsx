import { StrokePath } from "../ui/StrokePath.jsx";
import { SvgIcon } from "../ui/SvgIcon.jsx";

import { MagicWandIconSection } from "./MagicWandIconSection.jsx";

export function MagicWandIcon({ className = "", width = "18px", height = "18px", ...rest }) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <MagicWandIconSection />
    </SvgIcon>
  );
}
