import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { parameterGroups } from "../modelDefaults.js";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { mapOpenRouterModel } from "../modelsHelpers.js";
import { saveCustomModel } from "./saveCustomModel.js";
import { testCustomModel } from "./testCustomModel.js";
import { useCustomModelTesting } from "./useCustomModelTesting.js";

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
  const [authType, setAuthType] = useState(
    savedAuthHeaderRows.length === 0
      ? "no-auth"
      : savedAuthHeaderRows.some(
            (item) =>
              item.key === "awsAccessKey" ||
              item.key === "awsSecretKey" ||
              item.key === "awsRegion",
          )
        ? "aws-credentials"
        : "api-key-header",
  );
  const [authHeaderRows, setAuthHeaderRows] = useState(
    savedAuthHeaderRows.length > 0
      ? savedAuthHeaderRows
      : [
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ],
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
  const [openRouterAPIKey, setOpenRouterAPIKey] = useState("");
  const [models, setModels] = useState([]);
  const [selectedOrModels, setSelectedOrModels] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isAddingModels, setIsAddingModels] = useState(false);
  const [modelPricingEntry, setModelPricingEntry] = useState({
    prompt: customModel?.pricePerMillionTokens?.prompt?.toString() || "",
    completion: customModel?.pricePerMillionTokens?.completion?.toString() || "",
    cache_creation: customModel?.pricePerMillionTokens?.cache_creation?.toString() || "",
    cache_read: customModel?.pricePerMillionTokens?.cache_read?.toString() || "",
  });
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
    enabled: usesTypingMindProxy,
    capabilitiesAutoCheck,
    error,
    i18n,
    modelPricingEntry,
    runTestFromServer,
    setResponse: setTestResponse,
    setText: setErrorMessage,
    setSelectedTabID,
    showPricingInput,
    showProxyOptions,
    src: iconUrl,
    state: customModelID,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    proxyExpiryHours,
    id: entryMethodID,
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
        setEnabled: setUsesTypingMindProxy,
        setCapabilitiesAutoCheck,
        setRecord: setModelPricingEntry,
        setSrc: setIconUrl,
        setState: setCustomModelID,
        setExternalImageURLSupported,
        setProxyExpiryHours,
        setEndpoint,
        setSupportedParameters,
        setApiType,
        setUseProxy,
        setFilteredHeaderRows,
        setBodyRows,
        setText: setErrorMessage,
        setCustomModelDescription,
        setContextLength,
        setModelID,
        id: entryMethodID,
        endpoint,
        apiType,
        modelID,
      },
      customModelTestingOptions,
    );
  const importAndSaveCustomModel = async () => {
    setLocked(true);
    setErrorMessage("");
    try {
      const customModelTestingOptions = await handleImportModelJson();
      await handleSaveCustomModel(customModelTestingOptions);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
    } finally {
      setLocked(false);
    }
  };
  const handleTestCustomModel = () =>
    testCustomModel({
      probeCapabilities: handleProbeModelCapabilities,
      importModelInfo: handleImportModelJson,
      divRef,
      i18n,
      setLocked,
      setResponse: setTestResponse,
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
      setText: setErrorMessage,
      setSelectedTabID,
    });
  const saveTestedCustomModel = async () => {
    setLocked(true);
    setErrorMessage("");
    try {
      await handleSaveCustomModel(customModelTestingOptions);
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message || i18n._(somethingWentWrongMessage));
    } finally {
      setLocked(false);
    }
  };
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
  const importOpenRouterModels = async () => {
    setIsDisabled(true);
    setErrorMessage("");
    try {
      const response = await fetch("https://openrouter.ai/api/v1/models/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${openRouterAPIKey}`,
          "Content-Type": "application/json",
        },
      });
      if (response.status === 401 || response.status === 403) {
        setErrorMessage(
          _({
            id: "zEycHG" /* Invalid API key. Please check your API key and try again. */,
          }),
        );
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(responseData.userMessage || i18n._(somethingWentWrongMessage));
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const fetchedModels = ((await response.json()).data || []).map(mapOpenRouterModel);
      setModels(fetchedModels);
      setSelectedOrModels([]);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error("or test failed", error);
    } finally {
      setIsDisabled(false);
    }
  };
  return {
    handleSaveCustomModel: importAndSaveCustomModel,
    testOrSaveCustomModel,
    setModelTitle,
    getParameterGroup,
    divRef,
    modelTitle,
    enabled: usesTypingMindProxy,
    capabilitiesAutoCheck,
    isAutoCheckInitiallyOn,
    tabList,
    isAddingModels,
    importOpenRouterModels,
    isDisabled,
    isExistingModel,
    models,
    modelPricingEntry,
    response: testResponse,
    selectedOrModels,
    setEnabled: setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setIsAddingModels,
    setModels,
    setRecord: setModelPricingEntry,
    setResponse: setTestResponse,
    setSelectedOrModels,
    setSrc: setIconUrl,
    setVisionSupported,
    setPdfSupported,
    setExternalImageURLSupported,
    setSystemMessageSupported,
    setStreamOutputSupported,
    setThinkingSupported,
    setPromptCachingSupported,
    setProviderTools,
    setProxyExpiryHours,
    setId: setEntryMethodID,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setAuthHeaderRows,
    setPluginSupported,
    setText: setErrorMessage,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    setOpenRouterAPIKey,
    src: iconUrl,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    proxyExpiryHours,
    id: entryMethodID,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    authHeaderRows,
    pluginSupported,
    text: errorMessage,
    selectedTabID,
    customModelDescription,
    contextLength,
    modelID,
    jsonText,
    openRouterAPIKey,
  };
}
