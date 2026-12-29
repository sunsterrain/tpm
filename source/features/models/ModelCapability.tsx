import type { IconComponent } from "../../shared/types";
import type { ComponentProps, ReactNode } from "react";
import type { Translate } from "../../shared/types/i18n.d.ts";

import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";

interface ModelCapabilityProps {
  label: ReactNode;
  icon: IconComponent;
  isSupported: boolean;
  translate: Translate;
}

// One model feature with its icon, or greyed out with a cross when the model lacks it.
export function ModelCapability({
  label,
  icon: Icon,
  isSupported,
  translate,
}: ModelCapabilityProps) {
  return (
    <div className="flex items-center gap-2 cursor-default">
      <CapabilityIcon
        supported={isSupported}
        aria-label={isSupported ? translate("supported") : translate("not supported")}
      >
        {isSupported ? <Icon className="w-3.5 h-3.5" /> : <CloseIcon className="w-3.5 h-3.5" />}
      </CapabilityIcon>
      <CapabilityName supported={isSupported}>{label}</CapabilityName>
    </div>
  );
}

function CapabilityIcon({
  supported,
  ...props
}: Omit<ComponentProps<"span">, "supported"> & { supported: boolean }) {
  return (
    <span
      className={`rounded-md p-1 ${
        supported
          ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
          : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600"
      }`}
      {...props}
    />
  );
}

function CapabilityName({
  supported,
  ...props
}: Omit<ComponentProps<"span">, "supported"> & { supported: boolean }) {
  return (
    <span
      className={`text-sm ${supported ? "text-slate-900 dark:text-white" : "text-neutral-400 dark:text-neutral-500"}`}
      {...props}
    />
  );
}
