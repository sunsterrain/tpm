import { EntryMethodButton } from "./resetCustomModelFormElements.jsx";
import { v4 as uuidv4 } from "uuid";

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
    <EntryMethodButton
      data-element-id="custom-model-input-method-tab"
      data-element-key={item.id}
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
      selected={entryMethodID === item.id}
      key={item.id}
    >
      {item.title}
    </EntryMethodButton>
  );
}
