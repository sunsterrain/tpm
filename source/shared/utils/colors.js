import { BRAND_HUE, BRAND_COLOR } from "../constants/ApplicationConstants.js";
import ColorHashColorHash from "color-hash";

export const hueToColor = ({
  hue,
  level = 5,
  format = "string",
  saturation = 76,
}) =>
  format === "string"
    ? `hsl(${hue}deg ${saturation}% ${level}%)`
    : {
        h: hue,
        s: saturation,
        l: level,
      };

export const getHueBackgroundColor = ({ hue }) =>
  hue === BRAND_HUE ? BRAND_COLOR : `hsl(${hue}deg 60% 37%)`;

export const DEFAULT_SIDEBAR_COLOR_HUE = 221;
const colorHash = new ColorHashColorHash({
  lightness: 0.4,
});

export const nameToHexColor = (tagName) => colorHash.hex(tagName);
