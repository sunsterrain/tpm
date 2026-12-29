import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { secretEditButtonClasses } from "./providerSettingsConstants.ts";
import type { ComponentProps } from "react";

type SecretEditButtonProps = Omit<ComponentProps<"button">, "label" | "pullsToEdge"> & {
  label: string;
  pullsToEdge?: boolean;
};

/** Pencil button that clears a saved secret so a new one can be typed. */
export function SecretEditButton({ label, pullsToEdge, ...rest }: SecretEditButtonProps) {
  return (
    <button
      type="button"
      className={joinClassNames("shrink-0", pullsToEdge ? "-me-2" : "", secretEditButtonClasses)}
      {...tooltip(label)}
      aria-label={label}
      {...rest}
    >
      <EditPencilIcon className="w-5 h-5" />
    </button>
  );
}
