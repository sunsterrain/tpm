import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import type { CustomModel, HeaderRow, Translate } from "../../../shared/types";
import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { parameterGroups } from "../modelDefaults.ts";
import { useCustomModelTesting } from "./useCustomModelTesting.ts";
import { useOpenRouterImport } from "./useOpenRouterImport.ts";
import { createCustomModelSaving } from "./createCustomModelSaving.ts";
import type { TokenPrice } from "../../../shared/types";

const awsCredentialKeys = ["awsAccessKey", "awsSecretKey", "awsRegion"];

/** Which authentication option the saved headers of a model stand for. */
function getSavedAuthType(savedAuthHeaderRows: HeaderRow[]) {
  if (savedAuthHeaderRows.length === 0) return "no-auth";
  return savedAuthHeaderRows.some((headerRow: HeaderRow) =>
    awsCredentialKeys.includes(headerRow.key),
  )
    ? "aws-credentials"
    : "api-key-header";
}

/** Saved prices as the text shown in the price fields. */
function getPricingEntry(savedPrices: Partial<TokenPrice> | undefined) {
  const priceText = (name: "prompt" | "completion" | "cache_creation" | "cache_read") =>
    savedPrices?.[name]?.toString() || "";
  return {
    prompt: priceText("prompt"),
    completion: priceText("completion"),
    cache_creation: priceText("cache_creation"),
    cache_read: priceText("cache_read"),
  };
}

export function useCustomModelForm({
  _,
  customModel,
  error,
  i18n,
  items,
  onAdd,
  onClose,
  onUpdate,
  runTestFromServer,
  setLocked,
  showPricingInput,
  showProxyOptions,
}: {
  _: Translate;
  customModel?: CustomModel;
  error: any;
  i18n: I18n;
  items: { id: string; title: string }[];
  onAdd: () => void;
  onClose: (...args: any[]) => any;
  onUpdate: (changes: Record<string, any>) => void;
  runTestFromServer: () => any;
  setLocked: Dispatch<SetStateAction<boolean>>;
  showPricingInput: (...args: any[]) => any;
  showProxyOptions: boolean;
}) {
  const [customModelID, setCustomModelID] = useState(customModel?.id || uuidv4());
  const [modelTitle, setModelTitle] = useState(customModel?.title || "");
  const [customModelDescription, setCustomModelDescription] = useState(
    customModel?.description || "",
  );
  const [iconUrl, setIconUrl] = useState(customModel?.iconUrl || "");
  const [endpoint, setEndpoint] = useState(customModel?.endpoint || "");
  const [contextLength, setContextLength] = useState(customModel?.contextLength || 128_000);
  const [modelID, setModelID] = useState(customModel?.modelID || "");
  const [apiType, setApiType] = useState(customModel?.apiType || "openai");
  const [useProxy, setUseProxy] = useState(customModel?.useProxy ?? false);
  const [errorMessage, setErrorMessage] = useState("");
  const savedAuthHeaderRows =
    customModel?.headerRows?.filter((headerRow: HeaderRow) => headerRow.isAuthHeader === true) ||
    [];
  const [filteredHeaderRows, setFilteredHeaderRows] = useState(
    customModel?.headerRows?.filter((headerRow: HeaderRow) => headerRow.isAuthHeader !== true) ||
      [],
  );
  const [bodyRows, setBodyRows] = useState(customModel?.bodyRows || []);
  const [authType, setAuthType] = useState(getSavedAuthType(savedAuthHeaderRows));
  const [authHeaderRows, setAuthHeaderRows] = useState(
    savedAuthHeaderRows.length > 0
      ? savedAuthHeaderRows
      : [{ id: uuidv4(), key: "Authorization", value: "" }],
  );
  const [pluginSupported, setPluginSupported] = useState(customModel?.pluginSupported ?? false);
  const [visionSupported, setVisionSupported] = useState(customModel?.visionSupported ?? false);
  const [pdfSupported, setPdfSupported] = useState(customModel?.pdfSupported ?? false);
  const [externalImageURLSupported, setExternalImageURLSupported] = useState(
    customModel?.externalImageURLSupported ?? true,
  );
  const [systemMessageSupported, setSystemMessageSupported] = useState(
    customModel?.systemMessageSupported ?? true,
  );
  const [streamOutputSupported, setStreamOutputSupported] = useState(
    customModel?.streamOutputSupported ?? true,
  );
  const [thinkingSupported, setThinkingSupported] = useState(
    customModel?.thinkingSupported ?? false,
  );
  const [promptCachingSupported, setPromptCachingSupported] = useState(
    customModel?.promptCachingSupported ?? false,
  );
  const [providerTools, setProviderTools] = useState(customModel?.providerTools || []);
  const [usesTypingMindProxy, setUsesTypingMindProxy] = useState(
    customModel?.useTypingMindProxy ?? false,
  );
  const [proxyExpiryHours, setProxyExpiryHours] = useState(
    customModel?.expireTypingMindProxyAt
      ? Math.max(0, Math.round((customModel.expireTypingMindProxyAt - Date.now()) / 3_600_000))
      : null,
  );
  const [entryMethodID, setEntryMethodID] = useState(items[0].id);
  const [jsonText, setJsonText] = useState("");
  const openRouterImport = useOpenRouterImport({ _, i18n, setErrorMessage });
  const [modelPricingEntry, setModelPricingEntry] = useState(
    getPricingEntry(customModel?.pricePerMillionTokens),
  );
  const getParameterGroup = (apiType: string) => parameterGroups[apiType] || parameterGroups.global;
  const isAutoCheckInitiallyOn = !customModel || (customModel?.capabilitiesAutoCheck ?? false);
  const [capabilitiesAutoCheck, setCapabilitiesAutoCheck] = useState(isAutoCheckInitiallyOn);
  const [supportedParameters, setSupportedParameters] = useState(
    customModel?.supportedParameters || getParameterGroup(apiType) || [],
  );
  const [selectedTabID, setSelectedTabID] = useState("authentication");
  const [testResponse, setTestResponse] = useState({
    status: "idle",
    result: null,
  });
  const divRef = useRef<HTMLDivElement | null>(null);
  const isExistingModel = !!customModel;
  const {
    hasAWSCredentials,
    handleProbeModelCapabilities,
    handleImportModelJson,
    tabList,
    customModelTestingOptions,
  } = useCustomModelTesting({
    _,
    getParameterGroup,
    modelTitle,
    usesTypingMindProxy,
    capabilitiesAutoCheck,
    error,
    i18n,
    modelPricingEntry,
    runTestFromServer,
    setTestResponse,
    setErrorMessage,
    setSelectedTabID,
    showPricingInput,
    showProxyOptions,
    iconUrl,
    customModelID,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    proxyExpiryHours,
    entryMethodID,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    authHeaderRows,
    pluginSupported,
    customModelDescription,
    contextLength,
    modelID,
    jsonText,
  });
  const { importAndSaveCustomModel, testOrSaveCustomModel } = createCustomModelSaving({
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
    setLocked,
    i18n,
    handleImportModelJson,
    handleProbeModelCapabilities,
    divRef,
    setTestResponse,
    setVisionSupported,
    setPdfSupported,
    setSystemMessageSupported,
    setStreamOutputSupported,
    setThinkingSupported,
    setPromptCachingSupported,
    setProviderTools,
    setPluginSupported,
    setSelectedTabID,
    customModelTestingOptions,
    capabilitiesAutoCheck,
    testResponse,
  });
  return {
    ...openRouterImport,
    handleSaveCustomModel: importAndSaveCustomModel,
    testOrSaveCustomModel,
    setModelTitle,
    getParameterGroup,
    divRef,
    modelTitle,
    usesTypingMindProxy,
    capabilitiesAutoCheck,
    isAutoCheckInitiallyOn,
    tabList,
    isExistingModel,
    modelPricingEntry,
    testResponse,
    setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setModelPricingEntry,
    setTestResponse,
    setIconUrl,
    setVisionSupported,
    setPdfSupported,
    setExternalImageURLSupported,
    setSystemMessageSupported,
    setStreamOutputSupported,
    setThinkingSupported,
    setPromptCachingSupported,
    setProviderTools,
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
    setPluginSupported,
    setErrorMessage,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    iconUrl,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    proxyExpiryHours,
    entryMethodID,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    authHeaderRows,
    pluginSupported,
    errorMessage,
    selectedTabID,
    customModelDescription,
    contextLength,
    modelID,
    jsonText,
  };
}
