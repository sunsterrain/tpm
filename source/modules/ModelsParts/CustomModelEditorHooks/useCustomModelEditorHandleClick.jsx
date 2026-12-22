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
  const [el, callback2] = useState(customModel?.title || "");
  const [customModelDescription, setValue] = useState(
    customModel?.description || "",
  );
  const [src, setSrc] = useState(customModel?.iconUrl || "");
  const [endpoint, setState2] = useState(customModel?.endpoint || "");
  const [contextLength, setValue3] = useState(
    customModel?.contextLength || 128e3,
  );
  const [modelID, setValue4] = useState(customModel?.modelID || "");
  const [apiType, setState3] = useState(customModel?.apiType || "openai");
  const [useProxy, setState4] = useState(customModel?.useProxy ?? false);
  const [text, setText] = useState("");
  const filtered =
    customModel?.headerRows?.filter(
      (headerRow) => headerRow.isAuthHeader === true,
    ) || [];
  const [filteredHeaderRows, setState5] = useState(
    customModel?.headerRows?.filter(
      (headerRow) => headerRow.isAuthHeader !== true,
    ) || [],
  );
  const [bodyRows, setState6] = useState(customModel?.bodyRows || []);
  const [state7, setState7] = useState(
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
  const [filtered3, setState8] = useState(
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
  const [pluginSupported, setState9] = useState(
    customModel?.pluginSupported ?? false,
  );
  const [visionSupported, setState10] = useState(
    customModel?.visionSupported ?? false,
  );
  const [pdfSupported, setState11] = useState(
    customModel?.pdfSupported ?? false,
  );
  const [externalImageURLSupported, setState12] = useState(
    customModel?.externalImageURLSupported ?? true,
  );
  const [systemMessageSupported, setState13] = useState(
    customModel?.systemMessageSupported ?? true,
  );
  const [streamOutputSupported, setState14] = useState(
    customModel?.streamOutputSupported ?? true,
  );
  const [thinkingSupported, setState15] = useState(
    customModel?.thinkingSupported ?? false,
  );
  const [promptCachingSupported, setState16] = useState(
    customModel?.promptCachingSupported ?? false,
  );
  const [providerTools, setState17] = useState(
    customModel?.providerTools || [],
  );
  const [enabled, setEnabled] = useState(
    customModel?.useTypingMindProxy ?? false,
  );
  const [state18, setState18] = useState(
    customModel?.expireTypingMindProxyAt
      ? Math.max(
          0,
          Math.round((customModel.expireTypingMindProxyAt - Date.now()) / 36e5),
        )
      : null,
  );
  const [id, setState19] = useState(items[0].id);
  const [value5, setValue5] = useState("");
  const [value6, setValue6] = useState("");
  const [models, setModels] = useState([]);
  const [selectedOrModels, setSelectedOrModels] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false);
  const [flag2, setFlag] = useState(false);
  const [modelPricingEntry, setRecord] = useState({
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
  const [supportedParameters, setState20] = useState(
    customModel?.supportedParameters || getParameterGroup(apiType) || [],
  );
  const [id2, setText2] = useState("authentication");
  const [response, setRecord2] = useState({
    status: "idle",
    result: null,
  });
  const divRef = useRef(null);
  const isMissing = !!customModel;
  const {
    callback5,
    handleProbeModelCapabilities: callback7,
    handleImportModelJson: callback9,
    filtered2,
    customModelTestingOptions,
  } = useCustomModelTesting({
    _,
    getParameterGroup,
    el,
    enabled,
    enabled2,
    error,
    i18n,
    modelPricingEntry,
    runTestFromServer,
    setRecord2,
    setText,
    setText2,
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
    state18,
    id,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    state7,
    filtered: filtered3,
    pluginSupported,
    customModelDescription,
    contextLength,
    modelID,
    value5,
  });
  const handleSaveCustomModel = (customModelTestingOptions) =>
    saveCustomModel(
      {
        _,
        callback2,
        getParameterGroup,
        callback5,
        el,
        enabled22,
        isMissing,
        onAdd,
        onClose,
        onUpdate,
        setEnabled,
        setEnabled2,
        setRecord,
        setSrc,
        setState,
        setState12,
        setState18,
        setState2,
        setState20,
        setState3,
        setState4,
        setState5,
        setState6,
        setText,
        setValue2: setValue,
        setValue3,
        setValue4,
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
      const customModelTestingOptions = await callback9();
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
      callback7,
      callback9,
      divRef,
      i18n,
      setLocked,
      setRecord2,
      setState10,
      setState11,
      setState12,
      setState13,
      setState14,
      setState15,
      setState16,
      setState17,
      setState20,
      setState9,
      setText,
      setText2,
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
  const callback14 = async () => {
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
          Authorization: `Bearer ${value6}`,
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
    callback14,
    callback2,
    getParameterGroup,
    divRef,
    el,
    enabled,
    enabled2,
    enabled22,
    filtered2,
    flag2,
    handleClick,
    isDisabled,
    isMissing,
    models,
    modelPricingEntry,
    response,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setFlag2: setFlag,
    setModels,
    setRecord,
    setRecord2,
    setSelectedOrModels,
    setSrc,
    setState10,
    setState11,
    setState12,
    setState13,
    setState14,
    setState15,
    setState16,
    setState17,
    setState18,
    setState19,
    setState2,
    setState20,
    setState3,
    setState4,
    setState5,
    setState6,
    setState7,
    setState8,
    setState9,
    setText,
    setText2,
    setValue2: setValue,
    setValue3,
    setValue4,
    setValue5,
    setValue6,
    src,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    state18,
    id,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    state7,
    filtered: filtered3,
    pluginSupported,
    text,
    id2,
    customModelDescription,
    contextLength,
    modelID,
    value5,
    value6,
  };
}
