import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { useResolvedSidebarTheme } from "../useResolvedSidebarTheme.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { SvgIcon } from "../../../shared/ui/SvgIcon.jsx";

export function SidebarIconButton(props) {
  const fill = props.fill || "currentColor";
  const secondaryfill = props.secondaryfill || fill;
  const width = props.width || "1em";
  const height = props.height || "1em";
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...props}>
      <g fill={fill}>
        <circle
          cx="9"
          cy="9"
          fill="none"
          r="7.25"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="5.75 9.25 8 11.75 12.25 6.25"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}

export function SidebarThemedIconButton({
  icon: Icon,
  className,
  onClick,
  size = "small",
  tooltipContent,
  iconClassName,
  followSidebarTheme = true,
  ...rest
}) {
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <button
      {...(tooltipContent && {
        "data-tooltip-id": "global",
        "data-tooltip-content": tooltipContent,
      })}
      {...rest}
      onClick={onClick}
      className={joinClassNames(
        followSidebarTheme && resolvedSidebarTheme === "always-dark"
          ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
          : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500",
        size === "small"
          ? "p-2 md:p-1 rounded-lg md:rounded-md"
          : size === "extra-medium"
            ? "p-2.5 rounded-xl"
            : "p-2 rounded-lg",
        className,
        "cursor-default justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors",
      )}
    >
      <Icon
        className={joinClassNames(
          iconClassName,
          size === "extra-medium"
            ? "w-6 h-6"
            : size === "small"
              ? "w-5 h-5 md:w-4 md:h-4"
              : "w-5 h-5",
        )}
      />
    </button>
  );
}
