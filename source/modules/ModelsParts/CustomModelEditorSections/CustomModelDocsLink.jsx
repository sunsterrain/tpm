import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Trans } from "@lingui/react";
import { ExternalLinkIcon } from "../../icons/ExternalLinkIcon.jsx";
import { resetCustomModelForm } from "../CustomModelEditorHandlers/resetCustomModelForm.jsx";
import { Anchor } from "../../components/ui/Anchor.jsx";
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
    <Stack
      layout="column"
      line="slateGlassStrong"
      gap="3"
      mb="3"
      pb="3"
      borderBottom
      className="md:flex-row md:items-center md:justify-between"
    >
      <Row gap="2">
        <h1 className="text-xl font-bold tracking-tight">
          {isMissing ? (
            <Trans id="9GiKKG" /* Edit Custom Model */ />
          ) : (
            <Trans id="d2W4ef" /* Add Custom Model */ />
          )}
        </h1>
        <Anchor
          data-element-id="custom-model-docs-link"
          href="https://docs.typingmind.com/manage-and-connect-ai-models#custom-models"
          target="_blank"
          rel="noopener"
          tone="faint"
          hoverTone="accentLight"
          noShrink
          transition="colors"
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "gxcccc" /* Learn how to add a custom model */,
          })}
          aria-label={_({
            id: "gxcccc" /* Learn how to add a custom model */,
          })}
        >
          <ExternalLinkIcon width={18} height={18} />
        </Anchor>
      </Row>
      {isMissing ? null : (
        <Row
          gap="1"
          antialiased
          shrinkNone
          justify="start"
          maxWidth="full"
          overflow="xAuto"
          align="none"
        >
          <Stack layout="inline" padding="1" fill="grayLight" rounded="lg">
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
    </Stack>
  );
}
