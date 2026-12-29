import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";

import type { MouseEventHandler, ReactNode } from "react";

interface AddToStoreCardButtonProps {
  children: ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  "data-element-id"?: string;
}

export function AddToStoreCardButton({
  children,
  onClick,
  disabled = false,
  "data-element-id": elementID = "store-add-card-button",
}: AddToStoreCardButtonProps) {
  return (
    <AddPluginButton
      icon={<PlusIcon className="w-6 h-6 shrink-0" aria-hidden="true" />}
      data-element-id={elementID}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </AddPluginButton>
  );
}

interface StoreSectionHeaderProps {
  title?: ReactNode;
  leading: ReactNode;
  children?: ReactNode;
  hidden?: boolean;
}

export function StoreSectionHeader({
  title,
  leading,
  children,
  hidden = false,
}: StoreSectionHeaderProps) {
  if (!hidden && (title || leading || children)) {
    return (
      <div
        className={`flex flex-col justify-between gap-4 shrink-0 lg:flex-row lg:items-center ${leading ? "lg:border-b lg:border-slate-200 lg:dark:border-white/20 mb-6" : "pb-6"}`}
      >
        {title ? <h2 className="whitespace-nowrap text-2xl font-semibold">{title}</h2> : null}
        {leading}
        {children ? (
          <div
            className={`flex flex-wrap items-center gap-2 w-full md:flex-nowrap ${leading ? "md:justify-end" : ""} ${leading ? "" : "justify-between"} ${title ? "md:w-fit" : ""}`}
          >
            {children}
          </div>
        ) : null}
      </div>
    );
  }
  return null;
}

function AddPluginButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center justify-center text-slate-600 dark:text-slate-300 rounded-xl font-semibold gap-3 w-full transition-colors text-sm p-4 text-start border disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-blue-600 min-h-24 border-dashed border-slate-300 enabled:hover:bg-slate-900/10 dark:border-slate-600 dark:enabled:hover:bg-white/20"
      {...props}
    />
  );
}
