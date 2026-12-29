import type { Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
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
    _: Translate;
    setModelTitle: (value: string) => void;
    getParameterGroup: (apiType: string) => any;
    hasAWSCredentials: (...args: any[]) => any;
    modelTitle: string;
    isAutoCheckInitiallyOn: boolean;
    isExistingModel: boolean;
    onAdd: (payload: Record<string, any>) => void;
    onClose: () => void;
    onUpdate: (changes: Record<string, any>) => void;
    setUsesTypingMindProxy: (value: boolean) => void;
    setCapabilitiesAutoCheck: (value: boolean) => void;
    setModelPricingEntry: (value: { prompt: string; completion: string; cache_creation: string; cache_read: string; }) => void;
    setIconUrl: (value: string) => void;
    setCustomModelID: (value: string) => void;
    setExternalImageURLSupported: (value: boolean) => void;
    setProxyExpiryHours: Dispatch<SetStateAction<number | null>>;
    setEndpoint: (value: string) => void;
    setSupportedParameters: (value: string) => void;
    setApiType: (value: string) => void;
    setUseProxy: (value: boolean) => void;
    setFilteredHeaderRows: Dispatch<any>;
    setBodyRows: Dispatch<any>;
    setErrorMessage: Dispatch<SetStateAction<string>>;
    setCustomModelDescription: (value: string) => void;
    setContextLength: (value: number) => void;
    setModelID: (value: string) => void;
    entryMethodID: string;
    endpoint: string;
    apiType: string;
    modelID: string;
  },
  customModelTestingOptions: Record<string, any>,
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
