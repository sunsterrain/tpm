import { Stack } from "../../components/ui/Stack.jsx";
import { ModelApiOptions } from "../CustomModelEditorViews/ModelApiOptions.jsx";
import { CustomModelCapabilitiesAutoCheckCheckbox } from "../CustomModelEditorViews/CustomModelCapabilitiesAutoCheckCheckbox.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { ModelHeaders } from "../CustomModelEditorViews/ModelHeaders.jsx";
export function CustomModelEditorStack({
  Component,
  _,
  callback,
  callback15,
  callback3,
  enabled,
  enabled2,
  items2,
  locked,
  record2,
  setEnabled,
  setEnabled2,
  setState10,
  setState11,
  setState12,
  setState13,
  setState14,
  setState15,
  setState16,
  setState17,
  setState18,
  setState2,
  setState20,
  setState3,
  setState5,
  setState6,
  setState7,
  setState8,
  setState9,
  showClaudeBedrockOption,
  showProxyOptions,
  state10,
  state11,
  state12,
  state13,
  state14,
  state15,
  state16,
  state17,
  state18,
  state2,
  state20,
  state3,
  state5,
  state6,
  state7,
  state8,
  state9,
  text2,
}) {
  return (
    <Stack pt="4">
      {text2 === "authentication" ? (
        <ModelApiOptions
          eg={state3}
          eM={setState7}
          eI={setState8}
          ef={setState3}
          tc={setState20}
          ti={callback3}
          locked={locked}
          showClaudeBedrockOption={showClaudeBedrockOption}
          G={callback}
          ec={state2}
          ep={setState2}
          eC={state7}
          Z={_}
          eO={state8}
        />
      ) : text2 === "capabilities" ? (
        <CustomModelCapabilitiesAutoCheckCheckbox
          enabled2={enabled2}
          setEnabled2={setEnabled2}
          locked={locked}
          Z={_}
          tD={Component}
          eR={state13}
          ez={setState13}
          tu={record2}
          eB={state14}
          eW={setState14}
          eT={state9}
          eD={setState9}
          eP={state10}
          eE={setState10}
          eL={state11}
          eU={setState11}
          eK={state12}
          e_={setState12}
          eY={state15}
          eF={setState15}
          eH={state16}
          eV={setState16}
          eJ={state17}
          eZ={setState17}
          Q={items2}
          ti={callback3}
          eg={state3}
          to={state20}
          tc={setState20}
        />
      ) : text2 === "pricing" ? (
        <ResponsiveGrid
          columns={{
            base: 1,
            md: 2,
          }}
          gap={5}
          gapX={3}
        >
          {callback15({
            id: "prompt",
            label: _({
              id: "jEYe4x",
            }),
          })}
          {callback15({
            id: "completion",
            label: _({
              id: "EgVu-4",
            }),
          })}
          {callback15({
            id: "cache_creation",
            label: _({
              id: "l6s3wA",
            }),
          })}
          {callback15({
            id: "cache_read",
            label: _({
              id: "YCXpaX",
            }),
          })}
        </ResponsiveGrid>
      ) : text2 === "advanced" ? (
        <ModelHeaders
          ek={state5}
          Z={_}
          locked={locked}
          eN={setState5}
          eS={state6}
          eA={setState6}
          showProxyOptions={showProxyOptions}
          enabled={enabled}
          setEnabled={setEnabled}
          eQ={state18}
          eX={setState18}
        />
      ) : undefined}
    </Stack>
  );
}
