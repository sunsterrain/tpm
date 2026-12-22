import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { SmallSlateCaption } from "../components/common/SmallSlateCaption.jsx";
import { TableHeaderCell } from "../components/common/TableHeaderCell.jsx";
import { PaddedCell } from "../components/common/PaddedCell.jsx";
import { MediumBodyText } from "../components/common/MediumBodyText.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
export function ModelsOpenrouterSearchInputView({
  models,
  selectedOrModels,
  setSelectedOrModels,
}) {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(""),
    selectedOrModels2 = React.useMemo(
      () =>
        "" === value
          ? models
          : models.filter(
              (model) =>
                model?.title?.toLowerCase().includes(value.toLowerCase()) ||
                model?.modelID?.toLowerCase().includes(value.toLowerCase()),
            ),
      [models, value],
    ),
    isChecked =
      selectedOrModels2.length > 0 &&
      selectedOrModels2.every((item) => selectedOrModels.includes(item));
  return (
    <Stack fullWidth layout="column" gap="3">
      <SearchInput
        data-element-id="models-openrouter-search-input"
        placeholder={_({
          id: "cxgWdM",
        })}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <SmallSlateCaption>
        <Trans
          id="_-P8vA"
          values={{
            0: selectedOrModels2.length,
            1: models.length,
          }}
        />
      </SmallSlateCaption>
      <Stack
        fullWidth
        textSize="sm"
        className="max-h-[400px]"
        overflow="auto"
        scrollbar
        rounded="xl"
        bordered
        extraClassName="border-slate-200 dark:border-white/10"
      >
        <table className="min-w-full bg-white dark:bg-slate-800">
          <thead className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white sticky top-0">
            <tr>
              <TableHeaderCell>
                <LabeledCheckbox
                  data-element-id="models-openrouter-select-all-checkbox"
                  checked={isChecked}
                  onChange={(event) => {
                    event.target.checked
                      ? setSelectedOrModels(selectedOrModels2)
                      : setSelectedOrModels([]);
                  }}
                />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="6YtxFj" />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="wmnTZp" />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="a7u1N9" />
              </TableHeaderCell>
            </tr>
          </thead>
          <tbody className="overflow-y-auto">
            {selectedOrModels2.length > 0 ? (
              selectedOrModels2.map((item) => (
                <tr
                  data-element-id="models-openrouter-model-item"
                  data-element-key={item.modelID}
                  className="border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"
                  key={item.modelID}
                >
                  <PaddedCell>
                    <LabeledCheckbox
                      data-element-id="models-openrouter-model-checkbox"
                      checked={selectedOrModels.includes(item)}
                      onChange={(event) => {
                        event.target.checked
                          ? setSelectedOrModels([...selectedOrModels, item])
                          : setSelectedOrModels(
                              selectedOrModels.filter(
                                (selectedOrModel) => selectedOrModel !== item,
                              ),
                            );
                      }}
                    />
                  </PaddedCell>
                  <PaddedCell>
                    <MediumBodyText>{item.title}</MediumBodyText>
                    <MutedCaptionBlock>{item.modelID}</MutedCaptionBlock>
                  </PaddedCell>
                  <td className="py-2 px-4 text-sm text-slate-700 dark:text-slate-300">
                    <div>{(item.contextLength || 0).toLocaleString()}</div>
                  </td>
                  <td className="py-2 px-4 text-sm whitespace-nowrap text-slate-700 dark:text-slate-300">
                    {item.pricePerMillionTokens ? (
                      0 === item.pricePerMillionTokens.prompt &&
                      0 === item.pricePerMillionTokens.completion ? (
                        <Trans id="2POOFK" />
                      ) : (
                        <ReactJsxRuntime.Fragment>
                          <p>
                            $
                            {item.pricePerMillionTokens.prompt.toLocaleString()}{" "}
                            <Trans id="JpDzEJ" />
                          </p>
                          <p>
                            $
                            {item.pricePerMillionTokens.completion.toLocaleString()}{" "}
                            <Trans id="eUWcyZ" />
                          </p>
                        </ReactJsxRuntime.Fragment>
                      )
                    ) : (
                      <Trans id="5ELsGs" />
                    )}
                  </td>
                </tr>
              ))
            ) : value ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-slate-600 dark:text-slate-400 text-center"
                >
                  <Trans
                    id="EjHlKW"
                    values={{
                      query: value,
                    }}
                  />
                </td>
              </tr>
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-slate-600 dark:text-slate-400 text-center"
                >
                  <Trans id="1xVZkL" />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Stack>
    </Stack>
  );
}
