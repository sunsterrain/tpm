import type { Translate } from "../../../shared/types";
import { Text } from "../../../shared/ui/Text.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Row } from "../../../shared/ui/Row.tsx";
import { Trans } from "@lingui/react";
import { ExternalLinkIcon } from "../../../shared/icons/ExternalLinkIcon.tsx";
import { resetCustomModelForm } from "./resetCustomModelForm.tsx";
import { GuideIconLink } from "../../../shared/ui/text/GuideIconLink.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

function EditCustomModelSection(props: StackProps) {
  return (
    <Stack
      layout="column"
      line="slateGlassStrong"
      gap="3"
      mb="3"
      pb="3"
      borderBottom
      className="md:flex-row md:items-center md:justify-between"
      {...props}
    />
  );
}

function ModelDocsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="1"
      antialiased
      shrinkNone
      justify="start"
      maxWidth="full"
      overflow="xAuto"
      align="none"
      {...props}
    />
  );
}

function ModelDocsTabs(props: StackProps) {
  return <Stack layout="inline" padding="1" fill="grayLight" rounded="lg" {...props} />;
}

interface CustomModelHeaderProps {
  form: ReturnType<typeof useCustomModelForm>;
  _: Translate;
  items: { id: string; title: string }[];
  locked: boolean;
}

export function CustomModelHeader({ form, _, items, locked }: CustomModelHeaderProps) {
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
      <Row gap="2">
        <Text as="h1" scale="xl" weight="bold" tracking="tight">
          {isExistingModel ? (
            <Trans id="9GiKKG" /* Edit Custom Model */ />
          ) : (
            <Trans id="d2W4ef" /* Add Custom Model */ />
          )}
        </Text>
        <GuideIconLink
          data-element-id="custom-model-docs-link"
          href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
          target="_blank"
          rel="noopener"
          {...tooltip(
            _({
              id: "gxcccc" /* Learn how to add a custom model */,
            }),
          )}
          aria-label={_({
            id: "gxcccc" /* Learn how to add a custom model */,
          })}
        >
          <ExternalLinkIcon width={18} height={18} />
        </GuideIconLink>
      </Row>
      {isExistingModel ? null : (
        <ModelDocsRow>
          <ModelDocsTabs>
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
          </ModelDocsTabs>
        </ModelDocsRow>
      )}
    </EditCustomModelSection>
  );
}
