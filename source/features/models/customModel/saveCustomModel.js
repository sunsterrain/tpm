import { v4 as uuidv4 } from "uuid";

export async function saveCustomModel(
  {
    _,
    setModelTitle,
    getParameterGroup,
    hasAWSCredentials,
    modelTitle,
    isAutoCheckInitiallyOn,
    isExistingModel,
    onAdd,
    onClose,
    onUpdate,
    setEnabled,
    setCapabilitiesAutoCheck,
    setRecord,
    setSrc,
    setState,
    setExternalImageURLSupported,
    setProxyExpiryHours,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setText,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    id,
    endpoint,
    apiType,
    modelID,
  },
  customModelTestingOptions,
) {
  if (id === "import-json") {
    await onAdd([
      {
        ...customModelTestingOptions,
        createdAt: new Date(),
      },
    ]);
    onClose?.();
  } else if (
    (customModelTestingOptions.apiType === "bedrock-claude"
      ? hasAWSCredentials(customModelTestingOptions)
      : endpoint) &&
    modelTitle &&
    modelID &&
    apiType
  ) {
    if (isExistingModel) {
      await onUpdate(customModelTestingOptions);
    } else {
      await onAdd([
        {
          ...customModelTestingOptions,
          id: uuidv4(),
          createdAt: new Date(),
        },
      ]);
    }
    setState("");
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
    setRecord({
      prompt: "",
      completion: "",
      cache_creation: "",
      cache_read: "",
    });
    setCapabilitiesAutoCheck(isAutoCheckInitiallyOn);
    setEnabled(false);
    setProxyExpiryHours(null);
    onClose?.();
  } else
    setText(
      _({
        id: "wwrAsK" /* Please fill in all required fields */,
      }),
    );
}
