import * as React from "react";
import { parameterGroups, joinClassNames } from "../../ChatUtilities.jsx";
import {
  messageFWsBTs,
  mapOpenRouterModel,
  formLabelClasses,
  modelInputClasses,
} from "../../Models.jsx";
import "../../providers/GeminiRequestAdapter.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler2.jsx";
import { customModelEditorHandler3 } from "../CustomModelEditorHandlers/customModelEditorHandler3.jsx";
import { customModelEditorHandler4 } from "../CustomModelEditorHandlers/customModelEditorHandler4.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { useCustomModelEditorHandleClickFiltered2 } from "./useCustomModelEditorHandleClickFiltered2.jsx";
export function useCustomModelEditorHandleClick({
  _,
  callback2,
  customModel,
  el,
  error,
  i18n,
  items,
  locked,
  onAdd,
  onClose,
  onUpdate,
  runTestFromServer,
  setLocked,
  setSrc,
  setState,
  setState10,
  setState11,
  setState2,
  setState3,
  setState4,
  setState5,
  setState6,
  setState9,
  setText,
  setValue2,
  setValue3,
  setValue4,
  showPricingInput,
  showProxyOptions,
  src,
  state,
  state10,
  state11,
  state2,
  state3,
  state5,
  state6,
  state7,
  state8,
  state9,
  value2,
  value3,
  value4,
}) {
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
    "input-manually" === state19 && enabled2
      ? "completed" === record2.status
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
      if (401 === response.status || 403 === response.status)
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
  let handleClick2 = () =>
    handleClick2({
      i18n,
      onAdd,
      onClose,
      selectedOrModels,
      setFlag2,
      setText,
      showPricingInput,
      value6,
    });
  let callback15 = ({ id: id, label: label2 }) => (
    <div>
      <label className={formLabelClasses}>{label2}</label>
      <Stack position="relative">
        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
          <Text as="span" tone="captionGray">
            $
          </Text>
        </div>
        <input
          data-element-id="custom-model-pricing-input"
          data-element-key={id}
          type="text"
          placeholder="0.00"
          className={joinClassNames(
            modelInputClasses,
            "!ps-7 !pe-[112px] min-w-[80px]",
          )}
          autoComplete="off"
          value={record[id]}
          onChange={(event) =>
            setRecord((previousRecord) => ({
              ...previousRecord,
              [id]: event.target.value,
            }))
          }
          disabled={locked}
        />
        <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3">
          <Text as="span" tone="captionGray" scale="xs">
            <Trans id="Ks7fJG" />
          </Text>
        </div>
      </Stack>
    </div>
  );
  return {
    callback11,
    callback14,
    callback15,
    callback3,
    divRef,
    enabled,
    enabled2,
    enabled22,
    filtered2,
    flag2,
    handleClick,
    handleClick2,
    isDisabled,
    isMissing,
    models,
    record2,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setModels,
    setRecord,
    setRecord2,
    setSelectedOrModels,
    setState12,
    setState13,
    setState14,
    setState15,
    setState16,
    setState17,
    setState18,
    setState19,
    setState20,
    setText2,
    setValue5,
    setValue6,
    state12,
    state13,
    state14,
    state15,
    state16,
    state17,
    state18,
    state19,
    state20,
    text2,
    value5,
    value6,
  };
}
