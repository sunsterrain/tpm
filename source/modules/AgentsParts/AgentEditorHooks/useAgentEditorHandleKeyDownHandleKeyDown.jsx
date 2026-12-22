import { agentEditorHandler } from "../AgentEditorHandlers/agentEditorHandler.jsx";
import { agentEditorHandler2 } from "../AgentEditorHandlers/agentEditorHandler2.jsx";
import { toast } from "react-hot-toast";
import {
  isRuleMissingUserTags,
  messageX2knav,
  emptyAgentDefaults,
  ChatUtilitiesApi,
} from "../../Agents.jsx";
import { agentEditorHandler3 } from "../AgentEditorHandlers/agentEditorHandler3.jsx";
import * as React from "react";
import { DEFAULT_PROMPT_CATEGORIES } from "../../state/ApplicationConstants.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { SpinnerIcon } from "../../icons/ReactIconsStrokePack.jsx";
import { MagicWandIcon } from "../MagicWandIcon.jsx";
import { Trans } from "@lingui/react";
import * as HeadlessuiReact2 from "@headlessui/react";
import { AgentsEditorAutoFillModelButton } from "../AgentEditorSections/AgentsEditorAutoFillModelButton.jsx";
export function useAgentEditorHandleKeyDownHandleKeyDown({
  _,
  allowSelectModelAutoFill,
  availableModels,
  callback,
  character,
  dynamicContextEndpoints,
  enabled2,
  flag,
  flag2,
  flag4,
  getSimpleCompletion,
  i18n,
  isMissing,
  isUpdating,
  limits,
  onAdd,
  onCancel,
  onUpdate,
  setFlag,
  setModelToAutoFillCharacter,
  setState,
  setState10,
  setState2,
  setState3,
  setState4,
  setState5,
  setValue2,
  state,
  state11,
  state2,
  state3,
  state4,
  state7,
  userCategories,
  value2,
  value6,
  value7,
}) {
  let callback2 = () =>
    agentEditorHandler({
      _,
      callback,
    });
  let callback3 = (items) => {
    items.forEach((item) => {
      let text = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
      text?.startsWith("blob:") && URL.revokeObjectURL(text);
    });
  };
  let callback4 = () =>
    agentEditorHandler2({
      _,
      callback2,
      callback3,
      dynamicContextEndpoints,
      i18n,
      limits,
      onAdd,
      onCancel,
      setState,
      setState10,
      setState2,
      setState3,
      setState4,
      setState5,
      setValue2,
      state,
      state2,
      state4,
    });
  let callback5 = async () => {
    if (!state || !state4)
      return void toast.error(
        _({
          id: "Q9vh8b",
        }),
      );
    if (limits.some(isRuleMissingUserTags))
      return void toast.error(
        _({
          id: "nNcJGb",
        }),
      );
    if (
      state2 &&
      !state2.startsWith("http://") &&
      !state2.startsWith("https://") &&
      !state2.startsWith("/assets/ai-characters")
    )
      return void toast.error(
        _({
          id: "NI0r0N",
        }),
      );
    if (
      (dynamicContextEndpoints || []).some(
        (item) => !item.name || (item?.source !== "static" && !item.url),
      )
    )
      return void toast.error(
        _({
          id: "NdMF3Q",
        }),
      );
    try {
      let { payload, memoryBlobURLs } = await callback2();
      await onUpdate(
        {
          ...character,
          ...payload,
        },
        {
          throwOnError: true,
        },
      );
      callback3(memoryBlobURLs);
      onCancel();
    } catch (error) {
      console.error("Error updating character:", error);
      let userMessage = error.userMessage || i18n._(messageX2knav);
      toast.error(userMessage);
    }
  };
  let handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      callback8();
      return;
    }
    if (
      !flag &&
      !isUpdating &&
      !flag2 &&
      !flag4 &&
      event.key === "Enter" &&
      event.metaKey
    ) {
      event.preventDefault();
      isMissing ? callback5() : callback4();
      return;
    }
  };
  let callback6 = (value) =>
    agentEditorHandler3(
      {
        _,
        getSimpleCompletion,
        i18n,
        items2,
        setFlag,
        setState3,
        setState4,
        setValue2,
        state,
        state3,
        state4,
        value2,
        value6,
        value7,
      },
      value,
    );
  let items2 = availableModels;
  let value9 = enabled2 ? items2.find((item) => item.id === state11) : null;
  let amount = (value9?.contextLength || 0) / 2;
  let callback7 = () => {
    let record = callback(),
      value = character || emptyAgentDefaults;
    return Object.keys(record).some(
      (item) =>
        JSON.stringify(record[item]) !== JSON.stringify(value[item]) &&
        !(
          !value[item] &&
          [false, "", [], {}].some(
            (item2) => JSON.stringify(item2) === JSON.stringify(record[item]),
          )
        ) &&
        (typeof value[item] != "object" ||
          typeof record[item] != "object" ||
          !(0, ChatUtilitiesApi.aj)(value[item], record[item])),
    );
  };
  let callback8 = () => {
    if (
      !callback7() ||
      confirm(
        _({
          id: "yxWgYu",
        }),
      )
    ) {
      callback3(state7);
      onCancel();
    }
  };
  React.useEffect(() => {
    let handleBeforeunload = (event) => {
      if (callback7()) {
        event.preventDefault();
        event.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", handleBeforeunload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeunload);
    };
  }, [callback7]);
  let mapped = [
    ...userCategories.filter(
      (userCategory) => !DEFAULT_PROMPT_CATEGORIES.includes(userCategory),
    ),
    ...DEFAULT_PROMPT_CATEGORIES,
  ].map((item) => ({
    id: item,
    name: item,
  }));
  let callback9 = (value) => (
    <fieldset
      data-element-id="agents-editor-auto-fill-panel"
      data-element-key={value}
      className="inline-flex items-center rounded-lg disabled:opacity-50"
      disabled={!state.trim() || flag}
    >
      <Button
        data-element-id="agents-editor-auto-fill-button"
        onClick={() => callback6(value)}
        variant="primaryFlat"
        weight="medium"
        layout="row"
        gap="1"
        scale="xs"
        padding="mini"
        wrap="nowrap"
        position="relative"
        className={joinClassNames(
          "h-fit rounded-s-md focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900",
          allowSelectModelAutoFill ? "rounded-e-none" : "rounded-e-md",
        )}
      >
        {flag ? (
          <SpinnerIcon className="h-4 w-4 animate-spin" />
        ) : (
          <MagicWandIcon className="h-4 w-4" />
        )}
        <span>
          <Trans id="xBo-m8" />
          {value7 ? null : <span className="ms-1">🔒</span>}
        </span>
      </Button>
      {allowSelectModelAutoFill ? (
        <HeadlessuiReact2 value={value6} onChange={setModelToAutoFillCharacter}>
          <AgentsEditorAutoFillModelButton items2={items2} value6={value6} />
        </HeadlessuiReact2>
      ) : null}
    </fieldset>
  );
  return {
    amount,
    callback3,
    callback4,
    callback5,
    callback8,
    callback9,
    handleKeyDown,
    items2,
    mapped,
  };
}
