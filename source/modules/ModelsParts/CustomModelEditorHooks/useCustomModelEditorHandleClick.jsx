import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { parameterGroups } from "../../ChatUtilities.jsx";
import {
  somethingWentWrongMessage,
  mapOpenRouterModel,
} from "../../Models.jsx";
import "../../providers/GeminiRequestAdapter.jsx";
import "../CustomModelEditorHandlers/probeModelCapabilities.jsx";
import "../CustomModelEditorHandlers/importModelJson.jsx";
import { saveCustomModel } from "../CustomModelEditorHandlers/saveCustomModel.jsx";
import { testCustomModel } from "../CustomModelEditorHandlers/testCustomModel.jsx";
import { useCustomModelTesting } from "./useCustomModelTesting.jsx";
export function useCustomModelEditorHandleClick({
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
  const [customModelID, setCustomModelID] = useState(
    customModel?.id || uuidv4(),
  );
  const [modelTitle, setModelTitle] = useState(customModel?.title || "");
  const [customModelDescription, setCustomModelDescription] = useState(
    customModel?.description || "",
  );
  const [src, setSrc] = useState(customModel?.iconUrl || "");
  const [endpoint, setEndpoint] = useState(customModel?.endpoint || "");
  const [contextLength, setContextLength] = useState(
    customModel?.contextLength || 128e3,
  );
  const [modelID, setModelID] = useState(customModel?.modelID || "");
  const [apiType, setApiType] = useState(customModel?.apiType || "openai");
  const [useProxy, setUseProxy] = useState(customModel?.useProxy ?? false);
  const [errorMessage, setErrorMessage] = useState("");
  const filtered =
    customModel?.headerRows?.filter(
      (headerRow) => headerRow.isAuthHeader === true,
    ) || [];
  const [filteredHeaderRows, setFilteredHeaderRows] = useState(
    customModel?.headerRows?.filter(
      (headerRow) => headerRow.isAuthHeader !== true,
    ) || [],
  );
  const [bodyRows, setBodyRows] = useState(customModel?.bodyRows || []);
  const [authType, setAuthType] = useState(
    filtered.length === 0
      ? "no-auth"
      : filtered.some(
            (item) =>
              item.key === "awsAccessKey" ||
              item.key === "awsSecretKey" ||
              item.key === "awsRegion",
          )
        ? "aws-credentials"
        : "api-key-header",
  );
  const [filtered3, setFiltered] = useState(
    filtered.length > 0
      ? filtered
      : [
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ],
  );
  const [pluginSupported, setPluginSupported] = useState(
    customModel?.pluginSupported ?? false,
  );
  const [visionSupported, setVisionSupported] = useState(
    customModel?.visionSupported ?? false,
  );
  const [pdfSupported, setPdfSupported] = useState(
    customModel?.pdfSupported ?? false,
  );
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
  const [providerTools, setProviderTools] = useState(
    customModel?.providerTools || [],
  );
  const [usesTypingMindProxy, setUsesTypingMindProxy] = useState(
    customModel?.useTypingMindProxy ?? false,
  );
  const [proxyExpiryHours, setProxyExpiryHours] = useState(
    customModel?.expireTypingMindProxyAt
      ? Math.max(
          0,
          Math.round((customModel.expireTypingMindProxyAt - Date.now()) / 36e5),
        )
      : null,
  );
  const [id, setId] = useState(items[0].id);
  const [jsonText, setJsonText] = useState("");
  const [openRouterAPIKey, setOpenRouterAPIKey] = useState("");
  const [models, setModels] = useState([]);
  const [selectedOrModels, setSelectedOrModels] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isAddingModels, setIsAddingModels] = useState(false);
  const [modelPricingEntry, setModelPricingEntry] = useState({
    prompt: customModel?.pricePerMillionTokens?.prompt?.toString() || "",
    completion:
      customModel?.pricePerMillionTokens?.completion?.toString() || "",
    cache_creation:
      customModel?.pricePerMillionTokens?.cache_creation?.toString() || "",
    cache_read:
      customModel?.pricePerMillionTokens?.cache_read?.toString() || "",
  });
  const getParameterGroup = (apiType) =>
    parameterGroups[apiType] || parameterGroups.global;
  const isAutoCheckInitiallyOn =
    !customModel || (customModel?.capabilitiesAutoCheck ?? false);
  const [capabilitiesAutoCheck, setCapabilitiesAutoCheck] = useState(
    isAutoCheckInitiallyOn,
  );
  const [supportedParameters, setSupportedParameters] = useState(
    customModel?.supportedParameters || getParameterGroup(apiType) || [],
  );
  const [selectedTabID, setSelectedTabID] = useState("authentication");
  const [response, setResponse] = useState({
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
    el: modelTitle,
    enabled: usesTypingMindProxy,
    capabilitiesAutoCheck,
    error,
    i18n,
    modelPricingEntry,
    runTestFromServer,
    setResponse,
    setText: setErrorMessage,
    setSelectedTabID,
    showPricingInput,
    showProxyOptions,
    src,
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
    id,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    filtered: filtered3,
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
        el: modelTitle,
        isAutoCheckInitiallyOn,
        isExistingModel,
        onAdd,
        onClose,
        onUpdate,
        setEnabled: setUsesTypingMindProxy,
        setCapabilitiesAutoCheck,
        setRecord: setModelPricingEntry,
        setSrc,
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
        id,
        endpoint,
        apiType,
        modelID,
      },
      customModelTestingOptions,
    );
  const handleSaveCustomModel2 = async () => {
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
      setResponse,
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
  const handleSaveCustomModel3 = async () => {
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
    if (id === "input-manually" && capabilitiesAutoCheck) {
      if (response.status === "completed") {
        await handleSaveCustomModel3();
      } else {
        await handleTestCustomModel();
      }
    } else {
      await handleSaveCustomModel2();
    }
  };
  const handleClick = async () => {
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
        setErrorMessage(
          responseData.userMessage || i18n._(somethingWentWrongMessage),
        );
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const mapped = ((await response.json()).data || []).map(
        mapOpenRouterModel,
      );
      setModels(mapped);
      setSelectedOrModels([]);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error("or test failed", error);
    } finally {
      setIsDisabled(false);
    }
  };
  return {
    handleSaveCustomModel: handleSaveCustomModel2,
    testOrSaveCustomModel,
    setModelTitle,
    getParameterGroup,
    divRef,
    el: modelTitle,
    enabled: usesTypingMindProxy,
    capabilitiesAutoCheck,
    isAutoCheckInitiallyOn,
    tabList,
    isAddingModels,
    handleClick,
    isDisabled,
    isExistingModel,
    models,
    modelPricingEntry,
    response,
    selectedOrModels,
    setEnabled: setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setIsAddingModels,
    setModels,
    setRecord: setModelPricingEntry,
    setResponse,
    setSelectedOrModels,
    setSrc,
    setVisionSupported,
    setPdfSupported,
    setExternalImageURLSupported,
    setSystemMessageSupported,
    setStreamOutputSupported,
    setThinkingSupported,
    setPromptCachingSupported,
    setProviderTools,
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
    setPluginSupported,
    setText: setErrorMessage,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    setOpenRouterAPIKey,
    src,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    proxyExpiryHours,
    id,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    filtered: filtered3,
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
