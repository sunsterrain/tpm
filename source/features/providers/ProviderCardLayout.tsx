import { tooltip } from "../../shared/ui/tooltip.ts";

import { ProviderCardLabel } from "./ui/ProviderCardLabel.tsx";
import { translateApiSettingText } from "./translateApiSettingText.ts";

import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.tsx";

import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.tsx";

import { useLingui } from "@lingui/react";
import type { Provider, ProviderSettingDefinition } from "../../shared/types";
import type { ReactNode } from "react";

interface ProviderCardLayoutProps {
  variant: "popup" | "card";
  requiredInputID: string | undefined;
  requiredSettings: ProviderSettingDefinition[];
  provider: Provider;
  statusOrMenu: ReactNode;
  requiredFields: ReactNode;
  editActions: ReactNode;
}

export function ProviderCardLayout({
  variant,
  requiredInputID,
  requiredSettings,
  provider,
  statusOrMenu,
  requiredFields,
  editActions,
}: ProviderCardLayoutProps) {
  const { i18n, _: translate } = useLingui();
  return (
    <div
      className={`flex flex-col gap-2 ${variant === "popup" ? "" : "md:justify-between"} ${variant === "popup" ? "" : "md:flex-row"} ${variant === "popup" ? "" : "md:items-center"}`}
    >
      <div
        className={`flex items-center gap-2 h-fit ${variant === "popup" ? "shrink-0" : ""} ${!(variant === "popup") ? "w-full" : ""} ${variant === "popup" ? "" : "md:w-[190px]"}`}
      >
        {variant === "popup" ? (
          <ProviderCardLabel htmlFor={requiredInputID}>
            {translateApiSettingText({
              i18n,
              text: requiredSettings[0]?.label,
            })}{" "}
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          </ProviderCardLabel>
        ) : (
          <>
            <ModelAndProviderIcons size="rounded-medium" defaultURL={provider.iconURL} />
            <ProviderCardLabel htmlFor={requiredInputID}>{provider.title}</ProviderCardLabel>
          </>
        )}
        {provider.guideURL ? (
          <a
            data-element-id="provider-settings-card-guide-link"
            href={provider.guideURL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 shrink-0 transition-colors"
            {...tooltip(translate("Learn how to get your API key"))}
            aria-label={translate("Learn how to get your API key")}
          >
            <ExternalLinkIcon className="w-4 h-4" />
          </a>
        ) : null}
        {statusOrMenu ? <div className="shrink-0 ms-auto md:hidden">{statusOrMenu}</div> : null}
      </div>
      <div className="flex items-center min-w-0 flex-1 gap-2">
        {requiredFields}
        {editActions}
      </div>
    </div>
  );
}
