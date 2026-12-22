import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { joinClassNames4 } from "../../ChatPage.jsx";
import { chatComposerHandler5 } from "../ChatComposerHandlers/chatComposerHandler5.jsx";
import { InfoCircleIcon } from "../../icons/InfoCircleIcon.jsx";
import { Trans } from "@lingui/react";
export function ChatInputAttachmentList({
  allowToShowCostEstimation,
  callback17,
  callback36,
  chatFeatures,
  content,
  edittingIndex,
  fallbackModel,
  flag11,
  handleMessageContentUpdate,
  inert,
  modelInfo,
  ref4,
  ref6,
  setFlag11,
  setState3,
  setState4,
  showEstimatedCost2,
  state3,
  state4,
  state5,
  state6,
}) {
  return (
    <div inert={inert} className={inert ? "opacity-50" : ""}>
      {state3.length ? (
        <WrappingRow
          data-element-id="chat-input-attachment-list"
          align="center"
          justify="start"
          gap="2"
          mb="2"
          className={joinClassNames4()}
        >
          {state3.map((item, index) =>
            chatComposerHandler5(
              {
                allowToShowCostEstimation,
                callback17,
                chatFeatures,
                content,
                edittingIndex,
                fallbackModel,
                handleMessageContentUpdate,
                modelInfo,
                ref4,
                ref6,
                setState3,
                setState4,
                showEstimatedCost2,
                state3,
                state4,
                state5,
                state6,
              },
              item,
              index,
            ),
          )}
        </WrappingRow>
      ) : null}
      {flag11 && (content || "").indexOf("\n----") > -1 ? (
        <div className="w-full antialiased dark:text-white text-slate-900 p-3 mb-2 bg-white dark:bg-[--main-dark-color] rounded-xl ring-inset ring-1 ring-slate-400 dark:ring-slate-600 justify-start inline-flex gap-2">
          <InfoCircleIcon className="w-5 h-5 flex-shrink-0" />
          <Column gap="1">
            <Stack textSize="sm" weight="semibold" className="leading-5">
              <Trans
                id="A8sVYP"
                values={{
                  0: callback36(content).queueItems?.length + 1 || 0,
                }}
              />{" "}
              <button
                data-element-id="chat-input-queue-disable-button"
                onClick={() => setFlag11(false)}
                className="dark:text-red-500 text-red-600 font-semibold hover:underline"
              >
                (<Trans id="cO9-2L" />)
              </button>
            </Stack>
            <Stack textSize="sm" weight="normal" className="leading-5">
              <Trans id="7fH3I5" />
            </Stack>
          </Column>
        </div>
      ) : null}
    </div>
  );
}
