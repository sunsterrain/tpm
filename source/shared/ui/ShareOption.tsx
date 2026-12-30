import type { ComponentProps, ReactNode } from "react";
import { ActionButton } from "./ActionButton.tsx";
import { joinClassNames } from "../utils/joinClassNames.ts";

interface ShareOptionProps
  extends Pick<ComponentProps<typeof ActionButton>, "icon" | "disabled" | "onClick"> {
  elementID: string;
  label: ReactNode;
  /** Starts the button at the left on phones, for a grid with one column there. */
  startsLeftOnPhones?: boolean;
  /** What this way of sharing does, shown next to the button. */
  children: ReactNode;
}

/** One way to share something: a button and its explanation, as two cells of the surrounding grid. */
export function ShareOption({
  icon,
  elementID,
  disabled,
  onClick,
  label,
  startsLeftOnPhones,
  children,
}: ShareOptionProps) {
  return (
    <>
      <div
        className={joinClassNames(
          "flex items-center",
          startsLeftOnPhones ? "justify-start sm:justify-end" : "justify-end",
        )}
      >
        <ActionButton
          icon={icon}
          data-element-id={elementID}
          disabled={disabled}
          onClick={onClick}
          className="space-x-1"
        >
          {label}
        </ActionButton>
      </div>
      <div>{children}</div>
    </>
  );
}
