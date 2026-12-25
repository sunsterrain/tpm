import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { parameterGroups } from "../../ChatUtilities.jsx";
import { messageFWsBTs, mapOpenRouterModel } from "../../Models.jsx";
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
  const [state, setState] = useState(customModel?.id || uuidv4());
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
  const [text, setText] = useState("");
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
  const [filtered3, setFiltered3] = useState(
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
  const [enabled, setEnabled] = useState(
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
  const enabled22 =
    !customModel || (customModel?.capabilitiesAutoCheck ?? false);
  const [enabled2, setEnabled2] = useState(enabled22);
  const [supportedParameters, setSupportedParameters] = useState(
    customModel?.supportedParameters || getParameterGroup(apiType) || [],
  );
  const [selectedTabID, setSelectedTabID] = useState("authentication");
  const [response, setResponse] = useState({
    status: "idle",
    result: null,
  });
  const divRef = useRef(null);
  const isMissing = !!customModel;
  const {
    callback5: hasAWSCredentials,
    handleProbeModelCapabilities,
    handleImportModelJson,
    filtered2,
    customModelTestingOptions,
  } = useCustomModelTesting({
    _,
    getParameterGroup,
    el: modelTitle,
    enabled,
    enabled2,
    error,
    i18n,
    modelPricingEntry,
    runTestFromServer,
    setRecord2: setResponse,
    setText,
    setText2: setSelectedTabID,
    showPricingInput,
    showProxyOptions,
    src,
    state,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    state18: proxyExpiryHours,
    id,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    state7: authType,
    filtered: filtered3,
    pluginSupported,
    customModelDescription,
    contextLength,
    modelID,
    value5: jsonText,
  });
  const handleSaveCustomModel = (customModelTestingOptions) =>
    saveCustomModel(
      {
        _,
        callback2: setModelTitle,
        getParameterGroup,
        callback5: hasAWSCredentials,
        el: modelTitle,
        enabled22,
        isMissing,
        onAdd,
        onClose,
        onUpdate,
        setEnabled,
        setEnabled2,
        setRecord: setModelPricingEntry,
        setSrc,
        setState,
        setState12: setExternalImageURLSupported,
        setState18: setProxyExpiryHours,
        setState2: setEndpoint,
        setState20: setSupportedParameters,
        setState3: setApiType,
        setState4: setUseProxy,
        setState5: setFilteredHeaderRows,
        setState6: setBodyRows,
        setText,
        setValue2: setCustomModelDescription,
        setValue3: setContextLength,
        setValue4: setModelID,
        id,
        endpoint,
        apiType,
        modelID,
      },
      customModelTestingOptions,
    );
  const handleSaveCustomModel2 = async () => {
    setLocked(true);
    setText("");
    try {
      const customModelTestingOptions = await handleImportModelJson();
      await handleSaveCustomModel(customModelTestingOptions);
    } catch (error) {
      console.error(error);
      setText(error.message || i18n._(messageFWsBTs));
    } finally {
      setLocked(false);
    }
  };
  const handleTestCustomModel = () =>
    testCustomModel({
      callback7: handleProbeModelCapabilities,
      callback9: handleImportModelJson,
      divRef,
      i18n,
      setLocked,
      setRecord2: setResponse,
      setState10: setVisionSupported,
      setState11: setPdfSupported,
      setState12: setExternalImageURLSupported,
      setState13: setSystemMessageSupported,
      setState14: setStreamOutputSupported,
      setState15: setThinkingSupported,
      setState16: setPromptCachingSupported,
      setState17: setProviderTools,
      setState20: setSupportedParameters,
      setState9: setPluginSupported,
      setText,
      setText2: setSelectedTabID,
    });
  const handleSaveCustomModel3 = async () => {
    setLocked(true);
    setText("");
    try {
      await handleSaveCustomModel(customModelTestingOptions);
    } catch (error) {
      console.error(error);
      setText(error.message || i18n._(messageFWsBTs));
    } finally {
      setLocked(false);
    }
  };
  const testOrSaveCustomModel = async () => {
    if (id === "input-manually" && enabled2) {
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
    setText("");
    try {
      const response = await fetch("https://openrouter.ai/api/v1/models/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${openRouterAPIKey}`,
          "Content-Type": "application/json",
        },
      });
      if (response.status === 401 || response.status === 403) {
        setText(
          _({
            id: "zEycHG" /* Invalid API key. Please check your API key and try again. */,
          }),
        );
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setText(responseData.userMessage || i18n._(messageFWsBTs));
        return;
      }
      if (!response.ok) {
        setText(i18n._(messageFWsBTs));
        return;
      }
      const mapped = ((await response.json()).data || []).map(
        mapOpenRouterModel,
      );
      setModels(mapped);
      setSelectedOrModels([]);
    } catch (error) {
      setText(i18n._(messageFWsBTs));
      console.error("or test failed", error);
    } finally {
      setIsDisabled(false);
    }
  };
  return {
    handleSaveCustomModel: handleSaveCustomModel2,
    callback14: testOrSaveCustomModel,
    callback2: setModelTitle,
    getParameterGroup,
    divRef,
    el: modelTitle,
    enabled,
    enabled2,
    enabled22,
    filtered2,
    flag2: isAddingModels,
    handleClick,
    isDisabled,
    isMissing,
    models,
    modelPricingEntry,
    response,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setFlag2: setIsAddingModels,
    setModels,
    setRecord: setModelPricingEntry,
    setRecord2: setResponse,
    setSelectedOrModels,
    setSrc,
    setState10: setVisionSupported,
    setState11: setPdfSupported,
    setState12: setExternalImageURLSupported,
    setState13: setSystemMessageSupported,
    setState14: setStreamOutputSupported,
    setState15: setThinkingSupported,
    setState16: setPromptCachingSupported,
    setState17: setProviderTools,
    setState18: setProxyExpiryHours,
    setState19: setId,
    setState2: setEndpoint,
    setState20: setSupportedParameters,
    setState3: setApiType,
    setState4: setUseProxy,
    setState5: setFilteredHeaderRows,
    setState6: setBodyRows,
    setState7: setAuthType,
    setState8: setFiltered3,
    setState9: setPluginSupported,
    setText,
    setText2: setSelectedTabID,
    setValue2: setCustomModelDescription,
    setValue3: setContextLength,
    setValue4: setModelID,
    setValue5: setJsonText,
    setValue6: setOpenRouterAPIKey,
    src,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    state18: proxyExpiryHours,
    id,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    state7: authType,
    filtered: filtered3,
    pluginSupported,
    text,
    id2: selectedTabID,
    customModelDescription,
    contextLength,
    modelID,
    value5: jsonText,
    value6: openRouterAPIKey,
  };
}
