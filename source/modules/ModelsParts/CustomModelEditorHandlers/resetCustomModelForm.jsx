import { Button } from "../../components/ui/Button.jsx";
import { v4 as uuidv4 } from "uuid";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
export function resetCustomModelForm(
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
) {
  return (
    <Button
      data-element-id="custom-model-input-method-tab"
      data-element-key={item.id}
      type="button"
      onClick={() => {
        setId(item.id);
        setSelectedTabID("authentication");
        setModelTitle("");
        setCustomModelDescription("");
        setSrc("");
        setEndpoint("");
        setModelID("");
        setApiType("openai");
        setSupportedParameters(getParameterGroup("openai"));
        setContextLength(128e3);
        setUseProxy(false);
        setFilteredHeaderRows([]);
        setBodyRows([]);
        setExternalImageURLSupported(true);
        setText("");
        setJsonText("");
        setRecord({
          prompt: "",
          completion: "",
          cache_creation: "",
          cache_read: "",
        });
        setCapabilitiesAutoCheck(isAutoCheckInitiallyOn);
        setEnabled(false);
        setProxyExpiryHours(null);
        setAuthType("no-auth");
        setFiltered([
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ]);
        setOpenRouterAPIKey("");
        setModels([]);
        setSelectedOrModels([]);
        setResponse({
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
        id === item.id
          ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-50 shadow-sm"
          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-50",
      )}
      key={item.id}
    >
      {item.title}
    </Button>
  );
}
