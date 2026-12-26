import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { parameterGroups } from "../modelDefaults.js";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { saveCustomModel } from "./saveCustomModel.js";
import { testCustomModel } from "./testCustomModel.js";
import { useCustomModelTesting } from "./useCustomModelTesting.js";
import { useOpenRouterImport } from "./useOpenRouterImport.js";

const awsCredentialKeys = ["awsAccessKey", "awsSecretKey", "awsRegion"];

/** Which authentication option the saved headers of a model stand for. */
function getSavedAuthType(savedAuthHeaderRows) {
  if (savedAuthHeaderRows.length === 0) return "no-auth";
  return savedAuthHeaderRows.some((headerRow) => awsCredentialKeys.includes(headerRow.key))
    ? "aws-credentials"
    : "api-key-header";
}

/** Saved prices as the text shown in the price fields. */
function getPricingEntry(savedPrices) {
  const priceText = (name) => savedPrices?.[name]?.toString() || "";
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
}) {
  const [customModelID, setCustomModelID] = useState(customModel?.id || uuidv4());
  const [modelTitle, setModelTitle] = useState(customModel?.title || "");
  const [customModelDescription, setCustomModelDescription] = useState(
    customModel?.description || "",
  );
  const [iconUrl, setIconUrl] = useState(customModel?.iconUrl || "");
  const [endpoint, setEndpoint] = useState(customModel?.endpoint || "");
  const [contextLength, setContextLength] = useState(customModel?.contextLength || 128e3);
  const [modelID, setModelID] = useState(customModel?.modelID || "");
  const [apiType, setApiType] = useState(customModel?.apiType || "openai");
  const [useProxy, setUseProxy] = useState(customModel?.useProxy ?? false);
  const [errorMessage, setErrorMessage] = useState("");
  const savedAuthHeaderRows =
    customModel?.headerRows?.filter((headerRow) => headerRow.isAuthHeader === true) || [];
  const [filteredHeaderRows, setFilteredHeaderRows] = useState(
    customModel?.headerRows?.filter((headerRow) => headerRow.isAuthHeader !== true) || [],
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
      ? Math.max(0, Math.round((customModel.expireTypingMindProxyAt - Date.now()) / 36e5))
      : null,
  );
  const [entryMethodID, setEntryMethodID] = useState(items[0].id);
  const [jsonText, setJsonText] = useState("");
  const openRouterImport = useOpenRouterImport({ _, i18n, setErrorMessage });
  const [modelPricingEntry, setModelPricingEntry] = useState(
    getPricingEntry(customModel?.pricePerMillionTokens),
  );
  const getParameterGroup = (apiType) => parameterGroups[apiType] || parameterGroups.global;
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
  const divRef = useRef(null);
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
  const handleSaveCustomModel = (customModelTestingOptions) =>
    saveCustomModel(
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
      },
      customModelTestingOptions,
    );
  // Locks the form while a save runs and shows the message of anything that goes wrong.
  const runLockedSave = async (save) => {
    setLocked(true);
    setErrorMessage("");
    try {
      await save();
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
    } finally {
      setLocked(false);
    }
  };
  const importAndSaveCustomModel = () =>
    runLockedSave(async () => handleSaveCustomModel(await handleImportModelJson()));
  const handleTestCustomModel = () =>
    testCustomModel({
      probeCapabilities: handleProbeModelCapabilities,
      importModelInfo: handleImportModelJson,
      divRef,
      i18n,
      setLocked,
      setTestResponse,
      setVisionSupported,
      setPdfSupported,
      setExternalImageURLSupported,
      setSystemMessageSupported,
      setStreamOutputSupported,
      setThinkingSupported,
      setPromptCachingSupported,
      setProviderTools,
      setSupportedParameters,
      setPluginSupported,
      setErrorMessage,
      setSelectedTabID,
    });
  const saveTestedCustomModel = () =>
    runLockedSave(() => handleSaveCustomModel(customModelTestingOptions));
  const testOrSaveCustomModel = async () => {
    if (entryMethodID === "input-manually" && capabilitiesAutoCheck) {
      if (testResponse.status === "completed") {
        await saveTestedCustomModel();
      } else {
        await handleTestCustomModel();
      }
    } else {
      await importAndSaveCustomModel();
    }
  };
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
