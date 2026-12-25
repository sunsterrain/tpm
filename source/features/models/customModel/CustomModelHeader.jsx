import { Row } from "../../../shared/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { ExternalLinkIcon } from "../../../shared/icons/ExternalLinkIcon.jsx";
import { resetCustomModelForm } from "./resetCustomModelForm.jsx";
import { GuideIconLink } from "../../../shared/ui/text/GuideIconLink.jsx";
import {
  EditCustomModelSection,
  ModelDocsRow,
  ModelDocsTabs,
} from "./CustomModelHeaderElements.jsx";

export function CustomModelHeader({ form, _, items, locked }) {
  const {
    setModelTitle,
    getParameterGroup,
    isAutoCheckInitiallyOn,
    isAddingModels,
    isDisabled,
    isExistingModel,
    setEnabled,
    setCapabilitiesAutoCheck,
    setModels,
    setRecord,
    setResponse,
    setSelectedOrModels,
    setSrc,
    setExternalImageURLSupported,
    setProxyExpiryHours,
    setId,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setAuthHeaderRows,
    setText,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    setOpenRouterAPIKey,
    id,
  } = form;

  return (
    <EditCustomModelSection>
      <Row gap="2">
        <h1 className="text-xl font-bold tracking-tight">
          {isExistingModel ? (
            <Trans id="9GiKKG" /* Edit Custom Model */ />
          ) : (
            <Trans id="d2W4ef" /* Add Custom Model */ />
          )}
        </h1>
        <GuideIconLink
          data-element-id="custom-model-docs-link"
          href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
          target="_blank"
          rel="noopener"
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "gxcccc" /* Learn how to add a custom model */,
          })}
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
                  setEnabled,
                  setCapabilitiesAutoCheck,
                  setModels,
                  setRecord,
                  setResponse,
                  setSelectedOrModels,
                  setSrc,
                  setExternalImageURLSupported,
                  setProxyExpiryHours,
                  setId,
                  setEndpoint,
                  setSupportedParameters,
                  setApiType,
                  setUseProxy,
                  setFilteredHeaderRows,
                  setBodyRows,
                  setAuthType,
                  setAuthHeaderRows,
                  setText,
                  setSelectedTabID,
                  setCustomModelDescription,
                  setContextLength,
                  setModelID,
                  setJsonText,
                  setOpenRouterAPIKey,
                  id,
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
