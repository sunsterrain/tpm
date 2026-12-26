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
    setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setModelPricingEntry,
    setIconUrl,
    setCustomModelID,
    setExternalImageURLSupported,
    setProxyExpiryHours,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setErrorMessage,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    entryMethodID,
    endpoint,
    apiType,
    modelID,
  }: {
    _: any;
    setModelTitle: (value: any) => void;
    getParameterGroup: (...args: any[]) => any;
    hasAWSCredentials: (...args: any[]) => any;
    modelTitle: any;
    isAutoCheckInitiallyOn: boolean;
    isExistingModel: boolean;
    onAdd: (...args: any[]) => any;
    onClose: (...args: any[]) => any;
    onUpdate: (...args: any[]) => any;
    setUsesTypingMindProxy: (value: any) => void;
    setCapabilitiesAutoCheck: (value: any) => void;
    setModelPricingEntry: (value: any) => void;
    setIconUrl: (value: any) => void;
    setCustomModelID: (value: any) => void;
    setExternalImageURLSupported: (value: any) => void;
    setProxyExpiryHours: (value: any) => void;
    setEndpoint: (value: any) => void;
    setSupportedParameters: (value: any) => void;
    setApiType: (value: any) => void;
    setUseProxy: (value: any) => void;
    setFilteredHeaderRows: (value: any) => void;
    setBodyRows: (value: any) => void;
    setErrorMessage: (value: any) => void;
    setCustomModelDescription: (value: any) => void;
    setContextLength: (value: any) => void;
    setModelID: (value: any) => void;
    entryMethodID: string;
    endpoint: any;
    apiType: string;
    modelID: string;
  },
  customModelTestingOptions: any,
) {
  if (entryMethodID === "import-json") {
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
    setCustomModelID("");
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
    setModelPricingEntry({
      prompt: "",
      completion: "",
      cache_creation: "",
      cache_read: "",
    });
    setCapabilitiesAutoCheck(isAutoCheckInitiallyOn);
    setUsesTypingMindProxy(false);
    setProxyExpiryHours(null);
    onClose?.();
  } else
    setErrorMessage(
      _({
        id: "wwrAsK" /* Please fill in all required fields */,
      }),
    );
}
