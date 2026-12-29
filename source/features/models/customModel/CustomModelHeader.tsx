import type { Translate } from "../../../shared/types";

import { tooltip } from "../../../shared/ui/tooltip.ts";

import { Trans } from "@lingui/react";
import { ExternalLinkIcon } from "../../../shared/icons/ExternalLinkIcon.tsx";
import { resetCustomModelForm } from "./resetCustomModelForm.tsx";
import { GuideIconLink } from "../../../shared/ui/text/GuideIconLink.tsx";

import type { ComponentProps } from "react";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

function EditCustomModelSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col border-slate-200 dark:border-white/20 gap-3 mb-3 pb-3 border-b md:flex-row md:items-center md:justify-between"
      {...props}
    />
  );
}

function ModelDocsRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex gap-1 antialiased flex-shrink-0 justify-start max-w-full overflow-x-auto"
      {...props}
    />
  );
}

interface CustomModelHeaderProps {
  form: ReturnType<typeof useCustomModelForm>;
  translate: Translate;
  items: { id: string; title: string }[];
  locked: boolean;
}

export function CustomModelHeader({ form, translate, items, locked }: CustomModelHeaderProps) {
  const {
    setModelTitle,
    getParameterGroup,
    isAutoCheckInitiallyOn,
    isAddingModels,
    isDisabled,
    isExistingModel,
    setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setModels,
    setModelPricingEntry,
    setTestResponse,
    setSelectedOrModels,
    setIconUrl,
    setExternalImageURLSupported,
    setProxyExpiryHours,
    setEntryMethodID,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setAuthHeaderRows,
    setErrorMessage,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    setOpenRouterAPIKey,
    entryMethodID,
  } = form;

  return (
    <EditCustomModelSection>
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold tracking-tight">
          {isExistingModel ? <Trans id="Edit Custom Model" /> : <Trans id="Add Custom Model" />}
        </h1>
        <GuideIconLink
          data-element-id="custom-model-docs-link"
          href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
          target="_blank"
          rel="noopener"
          {...tooltip(translate("Learn how to add a custom model"))}
          aria-label={translate("Learn how to add a custom model")}
        >
          <ExternalLinkIcon width={18} height={18} />
        </GuideIconLink>
      </div>
      {isExistingModel ? null : (
        <ModelDocsRow>
          <div className="inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
            {items.map((item) =>
              resetCustomModelForm(
                {
                  setModelTitle,
                  getParameterGroup,
                  isAutoCheckInitiallyOn,
                  isAddingModels,
                  isDisabled,
                  locked,
                  setUsesTypingMindProxy,
                  setCapabilitiesAutoCheck,
                  setModels,
                  setModelPricingEntry,
                  setTestResponse,
                  setSelectedOrModels,
                  setIconUrl,
                  setExternalImageURLSupported,
                  setProxyExpiryHours,
                  setEntryMethodID,
                  setEndpoint,
                  setSupportedParameters,
                  setApiType,
                  setUseProxy,
                  setFilteredHeaderRows,
                  setBodyRows,
                  setAuthType,
                  setAuthHeaderRows,
                  setErrorMessage,
                  setSelectedTabID,
                  setCustomModelDescription,
                  setContextLength,
                  setModelID,
                  setJsonText,
                  setOpenRouterAPIKey,
                  entryMethodID,
                },
                item,
              ),
            )}
          </div>
        </ModelDocsRow>
      )}
    </EditCustomModelSection>
  );
}
