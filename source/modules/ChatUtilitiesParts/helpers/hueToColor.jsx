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
