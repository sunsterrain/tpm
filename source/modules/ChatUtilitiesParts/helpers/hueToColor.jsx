export let hueToColor = ({
  hue,
  level = 5,
  format = "string",
  saturation = 76,
}) =>
  "string" === format
    ? `hsl(${hue}deg ${saturation}% ${level}%)`
    : {
        h: hue,
        s: saturation,
        l: level,
      };
