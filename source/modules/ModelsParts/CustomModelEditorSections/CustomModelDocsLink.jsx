import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { ExternalLinkIcon } from "../../icons/ExternalLinkIcon.jsx";
import { resetCustomModelForm } from "../CustomModelEditorHandlers/resetCustomModelForm.jsx";
export function CustomModelDocsLink({
  _,
  callback2: setModelTitle,
  getParameterGroup,
  enabled22: enabled,
  flag2: isAddingModels,
  isDisabled,
  isMissing,
  items,
  locked,
  setEnabled,
  setEnabled2,
  setModels,
  setRecord,
  setRecord2,
  setSelectedOrModels,
  setSrc,
  setState12: setState,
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
  setText,
  setText2,
  setValue2: setValue,
  setValue3,
  setValue4,
  setValue5,
  setValue6,
  id,
}) {
  return (
    <div className="mb-3 pb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-200 dark:border-white/20">
      <Row gap="2">
        <h1 className="text-xl font-bold tracking-tight">
          {isMissing ? (
            <Trans id="9GiKKG" /* Edit Custom Model */ />
          ) : (
            <Trans id="d2W4ef" /* Add Custom Model */ />
          )}
        </h1>
        <a
          data-element-id="custom-model-docs-link"
          href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
          target="_blank"
          rel="noopener"
          className="shrink-0 text-slate-400 transition-colors hover:text-blue-500 dark:text-slate-500 dark:hover:text-blue-400"
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "gxcccc" /* Learn how to add a custom model */,
          })}
          aria-label={_({
            id: "gxcccc" /* Learn how to add a custom model */,
          })}
        >
          <ExternalLinkIcon width={18} height={18} />
        </a>
      </Row>
      {isMissing ? null : (
        <Row
          gap="1"
          antialiased
          shrinkNone
          justify="start"
          className="max-w-full"
          overflow="xAuto"
          align="none"
        >
          <Stack
            layout="inline"
            padding="1"
            className="bg-gray-100 dark:bg-gray-800"
            rounded="lg"
          >
            {items.map((item) =>
              resetCustomModelForm(
                {
                  callback2: setModelTitle,
                  getParameterGroup,
                  enabled22: enabled,
                  flag2: isAddingModels,
                  isDisabled,
                  locked,
                  setEnabled,
                  setEnabled2,
                  setModels,
                  setRecord,
                  setRecord2,
                  setSelectedOrModels,
                  setSrc,
                  setState12: setState,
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
                  setText,
                  setText2,
                  setValue2: setValue,
                  setValue3,
                  setValue4,
                  setValue5,
                  setValue6,
                  id,
                },
                item,
              ),
            )}
          </Stack>
        </Row>
      )}
    </div>
  );
}
