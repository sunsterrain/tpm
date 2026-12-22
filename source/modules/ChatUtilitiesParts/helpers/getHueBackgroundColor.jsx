import { BRAND_HUE, BRAND_COLOR } from "../../state/ApplicationConstants.jsx";
export const getHueBackgroundColor = ({ hue }) =>
  hue === BRAND_HUE ? BRAND_COLOR : `hsl(${hue}deg 60% 37%)`;
