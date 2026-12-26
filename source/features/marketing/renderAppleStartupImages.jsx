/** The devices we have a start-up picture for, sized in CSS pixels. */
const APPLE_DEVICES = [
  { name: "iPhone_17_Pro_Max__iPhone_16_Pro_Max", width: 440, height: 956, pixelRatio: 3 },
  { name: "iPhone_17_Pro__iPhone_17__iPhone_16_Pro", width: 402, height: 874, pixelRatio: 3 },
  {
    name: "iPhone_17_Air__iPhone_16_Plus__iPhone_15_Pro_Max__iPhone_15_Plus__iPhone_14_Pro_Max",
    width: 430,
    height: 932,
    pixelRatio: 3,
  },
  {
    name: "iPhone_16__iPhone_15_Pro__iPhone_15__iPhone_14_Pro",
    width: 393,
    height: 852,
    pixelRatio: 3,
  },
  {
    name: "iPhone_14_Plus__iPhone_13_Pro_Max__iPhone_12_Pro_Max",
    width: 428,
    height: 926,
    pixelRatio: 3,
  },
  {
    name: "iPhone_16e__iPhone_14__iPhone_13_Pro__iPhone_13__iPhone_12_Pro__iPhone_12",
    width: 390,
    height: 844,
    pixelRatio: 3,
  },
  {
    name: "iPhone_13_mini__iPhone_12_mini__iPhone_11_Pro__iPhone_XS__iPhone_X",
    width: 375,
    height: 812,
    pixelRatio: 3,
  },
  { name: "iPhone_11_Pro_Max__iPhone_XS_Max", width: 414, height: 896, pixelRatio: 3 },
  { name: "iPhone_11__iPhone_XR", width: 414, height: 896, pixelRatio: 2 },
  {
    name: "iPhone_8_Plus__iPhone_7_Plus__iPhone_6s_Plus__iPhone_6_Plus",
    width: 414,
    height: 736,
    pixelRatio: 3,
  },
  {
    name: "iPhone_8__iPhone_7__iPhone_6s__iPhone_6__4.7__iPhone_SE",
    width: 375,
    height: 667,
    pixelRatio: 2,
  },
  {
    name: "4__iPhone_SE__iPod_touch_5th_generation_and_later",
    width: 320,
    height: 568,
    pixelRatio: 2,
  },
  { name: "13__iPad_Pro_M4", width: 1032, height: 1376, pixelRatio: 2 },
  { name: "12.9__iPad_Pro", width: 1024, height: 1366, pixelRatio: 2 },
  { name: "11__iPad_Pro_M4", width: 834, height: 1210, pixelRatio: 2 },
  { name: "11__iPad_Pro__10.5__iPad_Pro", width: 834, height: 1194, pixelRatio: 2 },
  { name: "10.9__iPad_Air", width: 820, height: 1180, pixelRatio: 2 },
  { name: "10.5__iPad_Air", width: 834, height: 1112, pixelRatio: 2 },
  { name: "10.2__iPad", width: 810, height: 1080, pixelRatio: 2 },
  {
    name: "9.7__iPad_Pro__7.9__iPad_mini__9.7__iPad_Air__9.7__iPad",
    width: 768,
    height: 1024,
    pixelRatio: 2,
  },
  { name: "8.3__iPad_Mini", width: 744, height: 1133, pixelRatio: 2 },
];

/**
 * The picture shown while the installed app starts, for every Apple device and orientation.
 * This is a function and not a component, because next/head only picks up plain tags.
 */
export function renderAppleStartupImages() {
  return ["landscape", "portrait"].flatMap((orientation) =>
    APPLE_DEVICES.map(({ name, width, height, pixelRatio }) => (
      <link
        rel="apple-touch-startup-image"
        media={`screen and (device-width: ${width}px) and (device-height: ${height}px) and (-webkit-device-pixel-ratio: ${pixelRatio}) and (orientation: ${orientation})`}
        href={`splash_screens/${name}_${orientation}.png`}
        key={`${name}_${orientation}`}
      />
    )),
  );
}
