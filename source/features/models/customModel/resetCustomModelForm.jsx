import { Button } from "../../../shared/ui/Button.jsx";
import { v4 as uuidv4 } from "uuid";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

export function resetCustomModelForm(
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
) {
  return (
    <Button
      data-element-id="custom-model-input-method-tab"
      data-element-key={item.id}
      type="button"
      onClick={() => {
        setEntryMethodID(item.id);
        setSelectedTabID("authentication");
        setModelTitle("");
        setCustomModelDescription("");
        setIconUrl("");
        setEndpoint("");
        setModelID("");
        setApiType("openai");
        setSupportedParameters(getParameterGroup("openai"));
        setContextLength(128_000);
        setUseProxy(false);
        setFilteredHeaderRows([]);
        setBodyRows([]);
        setExternalImageURLSupported(true);
        setErrorMessage("");
        setJsonText("");
        setModelPricingEntry({
          prompt: "",
          completion: "",
          cache_creation: "",
          cache_read: "",
        });
        setCapabilitiesAutoCheck(isAutoCheckInitiallyOn);
        setUsesTypingMindProxy(false);
        setProxyExpiryHours(null);
        setAuthType("no-auth");
        setAuthHeaderRows([
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ]);
        setOpenRouterAPIKey("");
        setModels([]);
        setSelectedOrModels([]);
        setTestResponse({
          status: "idle",
          result: null,
        });
      }}
      disabled={locked || isDisabled || isAddingModels}
      rounded="md"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="compact"
      wrap="nowrap"
      className={joinClassNames(
        entryMethodID === item.id
          ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50",
      )}
      key={item.id}
    >
      {item.title}
    </Button>
  );
}
