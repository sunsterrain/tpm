import { tooltip } from "../../shared/ui/tooltip.ts";
import { workspaceTabTextOverrides } from "./workspaceTabTextOverrides.ts";

import { useTextDirection } from "../../i18n/useTextDirection.ts";
import { useLingui } from "@lingui/react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { WorkspaceExpandButton, WorkspaceTabLabel } from "./WorkspaceBarElements.tsx";
import type { MouseEventHandler } from "react";

export interface WorkspaceTabButtonProps {
  icon: any;
  activeIcon: any;
  elementID: string;
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  active: boolean;
  hidden: boolean;
  className: string;
  iconClassName: string;
  expandedMode: boolean;
  isAlwaysDark: boolean;
}

/** One tab of the workspace bar: icon with its name below, or only the icon when the bar is narrow. */
export function WorkspaceTabButton({
  icon,
  activeIcon,
  elementID,
  label,
  onClick,
  active,
  hidden,
  className,
  iconClassName,
  expandedMode,
  isAlwaysDark,
}: WorkspaceTabButtonProps) {
  const { inlineEndPlace } = useTextDirection();
  const { i18n } = useLingui();
  const workspaceTabTextOverride = workspaceTabTextOverrides[i18n.locale] || {};
  const Icon = (active && activeIcon) || icon;
  return (
    <WorkspaceExpandButton
      data-element-id={elementID}
      {...tooltip(expandedMode ? undefined : label, { place: inlineEndPlace })}
      aria-label={expandedMode ? undefined : label}
      hidden={hidden}
      className={joinClassNames(
        "items-center",
        expandedMode
          ? "inline-flex rounded-xl px-0.5 py-1.5 flex-col justify-start gap-1 md:gap-1.5 flex-1 md:flex-none md:w-full min-w-[62px] md:min-w-0 h-12 md:min-h-[50px] md:h-fit"
          : "flex rounded-[10px] w-9 h-9 justify-center",
        className,
        isAlwaysDark
          ? active
            ? "text-white bg-white/20"
            : "text-white/70 sm:hover:bg-white/20"
          : active
            ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
            : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20",
      )}
      onClick={onClick}
    >
      <Icon
        className={joinClassNames(
          iconClassName || (expandedMode ? "w-4 h-4" : "w-[18px] h-[18px]"),
          "flex-shrink-0",
        )}
      />
      {expandedMode ? (
        <WorkspaceTabLabel
          weight={active ? "semibold" : "normal"}
          leading="4"
          mx="auto"
          alignSelf="stretch"
          wMd="58px"
          className={joinClassNames(
            "text-ellipsis",
            workspaceTabTextOverride[elementID] || "text-xs",
          )}
        >
          {label}
        </WorkspaceTabLabel>
      ) : null}
    </WorkspaceExpandButton>
  );
}
