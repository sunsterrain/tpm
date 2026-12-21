import { BRAND_HUE, BRAND_COLOR } from "../../state/ApplicationConstants.jsx";
export let getHueBackgroundColor = ({ hue }) =>
  hue === BRAND_HUE ? BRAND_COLOR : `hsl(${hue}deg 60% 37%)`;
