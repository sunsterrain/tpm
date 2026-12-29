import { Switch } from "@headlessui/react";
import { joinClassNames } from "../utils/joinClassNames.ts";
import { ToggleKnob } from "./text/ToggleKnob.tsx";
import type { Dispatch, SetStateAction } from "react";

const looks: Record<string, any> = {
  outlined: {
    base: "group items-center border transition-all",
    on: "bg-[color:var(--brand-color,#2563eb)] border-transparent",
    off: "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
    size: { small: "h-6 w-10", medium: "h-8 w-12" },
  },
  filled: {
    base: "border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2",
    on: "bg-blue-600",
    off: "custom-plugins-switch-disabled-state bg-gray-200 dark:bg-zinc-700",
    size: { small: "h-4 w-7", medium: "h-6 w-11" },
  },
};

function OutlinedKnob({ enabled, size }: { enabled?: boolean; size?: string }) {
  return (
    <ToggleKnob
      aria-hidden="true"
      style={{ transform: enabled ? "translateX(19px)" : "translateX(3px)" }}
      box={size === "small" ? "4" : "6"}
      ring="0"
      duration="200"
      ease="in-out"
      fill={enabled ? "white" : "slate-600 | slate-400"}
      className="transform"
    />
  );
}

const filledKnobOffset: Record<string, any> = { small: "translate-x-3", medium: "translate-x-5" };

function FilledKnob({ enabled, size }: { enabled?: boolean; size?: any }) {
  return (
    <ToggleKnob
      aria-hidden="true"
      fill="white"
      transition="some"
      box={size === "small" ? "3" : "5"}
      shadow="base"
      ring="0"
      duration="200"
      ease="in-out"
      className={joinClassNames(
        "transform",
        enabled ? (filledKnobOffset[size] ?? filledKnobOffset.medium) : "translate-x-0",
      )}
    />
  );
}

interface ToggleSwitchControlProps {
  look: "outlined" | "filled";
  size?: string;
  locked: boolean | undefined;
  enabled: boolean | undefined;
  setEnabled?: Dispatch<SetStateAction<boolean>>;
  ariaLabel?: string;
}

/** The switch itself, without a label. `look` picks one of the two designs used in the app. */
export function ToggleSwitchControl({
  look,
  size = "medium",
  locked,
  enabled,
  setEnabled,
  ariaLabel,
}: ToggleSwitchControlProps) {
  const { base, on, off, size: sizes } = looks[look];
  const Knob = look === "outlined" ? OutlinedKnob : FilledKnob;
  return (
    <Switch
      dir="ltr"
      disabled={locked}
      checked={enabled}
      onChange={setEnabled}
      aria-label={ariaLabel}
      data-element-id={enabled ? "plugins-switch-enabled" : "plugins-switch-disabled"}
      className={joinClassNames(
        "rtl:-scale-x-100 cursor-default relative inline-flex flex-shrink-0 rounded-full duration-200 ease-in-out",
        base,
        sizes[size] ?? sizes.medium,
        enabled ? on : off,
        locked ? "opacity-50" : "",
      )}
    >
      <Knob enabled={enabled} size={size} />
    </Switch>
  );
}
