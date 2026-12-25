import { SvgIcon } from "../ui/SvgIcon.jsx";
import { joinClassNames } from "../utils/joinClassNames.js";

export function GradientMagicWandIcon({ className }) {
  return (
    <SvgIcon
      className={joinClassNames(className || "w-5 h-5")}
      stroke="currentColor"
      fill="url(#grad456)"
      strokeWidth="0"
      viewBox="0 0 512 512"
    >
      <defs>
        <linearGradient id="grad456" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            style={{
              stopColor: "rgb(96 165 250)",
              stopOpacity: 1,
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: "rgb(34 211 238)",
              stopOpacity: 1,
            }}
          />
        </linearGradient>
      </defs>
      <path d="M256 288c79.5 0 144-64.5 144-144S335.5 0 256 0 112 64.5 112 144s64.5 144 144 144zm128 32h-55.1c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16H128C57.3 320 0 377.3 0 448v16c0 26.5 21.5 48 48 48h416c26.5 0 48-21.5 48-48v-16c0-70.7-57.3-128-128-128z" />
    </SvgIcon>
  );
}
