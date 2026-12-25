import { Row } from "../../components/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { ExternalLinkIcon } from "../../icons/ExternalLinkIcon.jsx";
import { resetCustomModelForm } from "../CustomModelEditorHandlers/resetCustomModelForm.jsx";

import { GuideIconLink } from "../../components/text/GuideIconLink.jsx";
import {
  EditCustomModelSection,
  ModelDocsRow,
  ModelDocsTabs,
} from "./CustomModelDocsLinkElements.jsx";
export function CustomModelDocsLink({
  _,
  setModelTitle,
  getParameterGroup,
  isAutoCheckInitiallyOn,
  isAddingModels,
  isDisabled,
  isExistingModel,
  items,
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
  setFiltered,
  setText,
  setSelectedTabID,
  setCustomModelDescription,
  setContextLength,
  setModelID,
  setJsonText,
  setOpenRouterAPIKey,
  id,
}) {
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
                  setFiltered,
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
