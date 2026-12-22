import * as React from "react";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { parameterGroups } from "../../ChatUtilities.jsx";
import { messageFWsBTs, mapOpenRouterModel } from "../../Models.jsx";
import "../../providers/GeminiRequestAdapter.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler2.jsx";
import { customModelEditorHandler3 } from "../CustomModelEditorHandlers/customModelEditorHandler3.jsx";
import { customModelEditorHandler4 } from "../CustomModelEditorHandlers/customModelEditorHandler4.jsx";
import { useCustomModelEditorHandleClickFiltered2 } from "./useCustomModelEditorHandleClickFiltered2.jsx";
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
  let [state, setState] = React.useState(customModel?.id || uuidv4());
  let [el, callback2] = React.useState(customModel?.title || "");
  let [value2, setValue2] = React.useState(customModel?.description || "");
  let [src, setSrc] = React.useState(customModel?.iconUrl || "");
  let [state2, setState2] = React.useState(customModel?.endpoint || "");
  let [value3, setValue3] = React.useState(customModel?.contextLength || 128e3);
  let [value4, setValue4] = React.useState(customModel?.modelID || "");
  let [state3, setState3] = React.useState(customModel?.apiType || "openai");
  let [state4, setState4] = React.useState(customModel?.useProxy ?? false);
  let [text, setText] = React.useState("");
  let filtered =
    customModel?.headerRows?.filter((item) => item.isAuthHeader === true) || [];
  let [state5, setState5] = React.useState(
    customModel?.headerRows?.filter((item) => item.isAuthHeader !== true) || [],
  );
  let [state6, setState6] = React.useState(customModel?.bodyRows || []);
  let [state7, setState7] = React.useState(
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
  let [state8, setState8] = React.useState(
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
  let [state9, setState9] = React.useState(
    customModel?.pluginSupported ?? false,
  );
  let [state10, setState10] = React.useState(
    customModel?.visionSupported ?? false,
  );
  let [state11, setState11] = React.useState(
    customModel?.pdfSupported ?? false,
  );
  let [state12, setState12] = React.useState(
    customModel?.externalImageURLSupported ?? true,
  );
  let [state13, setState13] = React.useState(
    customModel?.systemMessageSupported ?? true,
  );
  let [state14, setState14] = React.useState(
    customModel?.streamOutputSupported ?? true,
  );
  let [state15, setState15] = React.useState(
    customModel?.thinkingSupported ?? false,
  );
  let [state16, setState16] = React.useState(
    customModel?.promptCachingSupported ?? false,
  );
  let [state17, setState17] = React.useState(customModel?.providerTools || []);
  let [enabled, setEnabled] = React.useState(
    customModel?.useTypingMindProxy ?? false,
  );
  let [state18, setState18] = React.useState(
    customModel?.expireTypingMindProxyAt
      ? Math.max(
          0,
          Math.round((customModel.expireTypingMindProxyAt - Date.now()) / 36e5),
        )
      : null,
  );
  let [state19, setState19] = React.useState(items[0].id);
  let [value5, setValue5] = React.useState("");
  let [value6, setValue6] = React.useState("");
  let [models, setModels] = React.useState([]);
  let [selectedOrModels, setSelectedOrModels] = React.useState([]);
  let [isDisabled, setIsDisabled] = React.useState(false);
  let [flag2, setFlag2] = React.useState(false);
  let [record, setRecord] = React.useState({
    prompt: customModel?.pricePerMillionTokens?.prompt?.toString() || "",
    completion:
      customModel?.pricePerMillionTokens?.completion?.toString() || "",
    cache_creation:
      customModel?.pricePerMillionTokens?.cache_creation?.toString() || "",
    cache_read:
      customModel?.pricePerMillionTokens?.cache_read?.toString() || "",
  });
  let callback3 = (value) => parameterGroups[value] || parameterGroups.global;
  let enabled22 = !customModel || (customModel?.capabilitiesAutoCheck ?? false);
  let [enabled2, setEnabled2] = React.useState(enabled22);
  let [state20, setState20] = React.useState(
    customModel?.supportedParameters || callback3(state3) || [],
  );
  let [text2, setText2] = React.useState("authentication");
  let [record2, setRecord2] = React.useState({
    status: "idle",
    result: null,
  });
  let divRef = React.useRef(null);
  let isMissing = !!customModel;
  const { callback5, callback7, callback9, filtered2, options2 } =
    useCustomModelEditorHandleClickFiltered2({
      _,
      callback3,
      el,
      enabled,
      enabled2,
      error,
      i18n,
      record,
      runTestFromServer,
      setRecord2,
      setText,
      setText2,
      showPricingInput,
      showProxyOptions,
      src,
      state,
      state10,
      state11,
      state12,
      state13,
      state14,
      state15,
      state16,
      state17,
      state18,
      state19,
      state2,
      state20,
      state3,
      state5,
      state6,
      state7,
      state8,
      state9,
      value2,
      value3,
      value4,
      value5,
    });
  let callback10 = (value) =>
    customModelEditorHandler3(
      {
        _,
        callback2,
        callback3,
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
        setValue2,
        setValue3,
        setValue4,
        state19,
        state2,
        state3,
        value4,
      },
      value,
    );
  let callback11 = async () => {
    setLocked(true);
    setText("");
    try {
      let value = await callback9();
      await callback10(value);
    } catch (error2) {
      console.error(error2);
      setText(error2.message || i18n._(messageFWsBTs));
    } finally {
      setLocked(false);
    }
  };
  let callback12 = () =>
    customModelEditorHandler4({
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
  let callback13 = async () => {
    setLocked(true);
    setText("");
    try {
      await callback10(options2);
    } catch (error2) {
      console.error(error2);
      setText(error2.message || i18n._(messageFWsBTs));
    } finally {
      setLocked(false);
    }
  };
  let callback14 = async () => {
    state19 === "input-manually" && enabled2
      ? record2.status === "completed"
        ? await callback13()
        : await callback12()
      : await callback11();
  };
  let handleClick = async () => {
    setIsDisabled(true);
    setText("");
    try {
      let response = await fetch("https://openrouter.ai/api/v1/models/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${value6}`,
          "Content-Type": "application/json",
        },
      });
      if (response.status === 401 || response.status === 403)
        return void setText(
          _({
            id: "zEycHG",
          }),
        );
      if (response.status >= 400) {
        let data = await response.json();
        setText(data.userMessage || i18n._(messageFWsBTs));
        return;
      }
      if (!response.ok) return void setText(i18n._(messageFWsBTs));
      let mapped = ((await response.json()).data || []).map(mapOpenRouterModel);
      setModels(mapped);
      setSelectedOrModels([]);
    } catch (error2) {
      setText(i18n._(messageFWsBTs));
      console.error("or test failed", error2);
    } finally {
      setIsDisabled(false);
    }
  };
  return {
    callback11,
    callback14,
    callback2,
    callback3,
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
    record,
    record2,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setFlag2,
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
    setValue2,
    setValue3,
    setValue4,
    setValue5,
    setValue6,
    src,
    state10,
    state11,
    state12,
    state13,
    state14,
    state15,
    state16,
    state17,
    state18,
    state19,
    state2,
    state20,
    state3,
    state5,
    state6,
    state7,
    state8,
    state9,
    text,
    text2,
    value2,
    value3,
    value4,
    value5,
    value6,
  };
}
