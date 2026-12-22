import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { SmallSlateCaption } from "../components/common/SmallSlateCaption.jsx";
import { TableHeaderCell } from "../components/common/TableHeaderCell.jsx";
import { PaddedCell } from "../components/common/PaddedCell.jsx";
import { MediumBodyText } from "../components/common/MediumBodyText.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
export function ModelsOpenrouterSearchInput({
  models,
  selectedOrModels,
  setSelectedOrModels,
}) {
  const { _ } = useLingui();
  const [query, setValue] = useState("");
  const selectedOrModels2 = useMemo(
    () =>
      query === ""
        ? models
        : models.filter(
            (model) =>
              model?.title?.toLowerCase().includes(query.toLowerCase()) ||
              model?.modelID?.toLowerCase().includes(query.toLowerCase()),
          ),
    [models, query],
  );
  const isChecked =
    selectedOrModels2.length > 0 &&
    selectedOrModels2.every((orModel) => selectedOrModels.includes(orModel));
  return (
    <Column fullWidth gap="3">
      <SearchInput
        data-element-id="models-openrouter-search-input"
        placeholder={_({
          id: "cxgWdM" /* Search models */,
        })}
        value={query}
        onChange={(event) => setValue(event.target.value)}
      />
      <SmallSlateCaption>
        <Trans
          id="_-P8vA"
          /* Showing {0} of {1} models */ values={{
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
                    if (event.target.checked) {
                      setSelectedOrModels(selectedOrModels2);
                    } else {
                      setSelectedOrModels([]);
                    }
                  }}
                />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="6YtxFj" /* Name */ />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="wmnTZp" /* Context Length */ />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="a7u1N9" /* Price */ />
              </TableHeaderCell>
            </tr>
          </thead>
          <tbody className="overflow-y-auto">
            {selectedOrModels2.length > 0 ? (
              selectedOrModels2.map((orModel) => (
                <tr
                  data-element-id="models-openrouter-model-item"
                  data-element-key={orModel.modelID}
                  className="border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"
                  key={orModel.modelID}
                >
                  <PaddedCell>
                    <LabeledCheckbox
                      data-element-id="models-openrouter-model-checkbox"
                      checked={selectedOrModels.includes(orModel)}
                      onChange={(event) => {
                        if (event.target.checked) {
                          setSelectedOrModels([...selectedOrModels, orModel]);
                        } else {
                          setSelectedOrModels(
                            selectedOrModels.filter(
                              (selectedOrModel) => selectedOrModel !== orModel,
                            ),
                          );
                        }
                      }}
                    />
                  </PaddedCell>
                  <PaddedCell>
                    <MediumBodyText>{orModel.title}</MediumBodyText>
                    <MutedCaptionBlock>{orModel.modelID}</MutedCaptionBlock>
                  </PaddedCell>
                  <td className="py-2 px-4 text-sm text-slate-700 dark:text-slate-300">
                    <div>{(orModel.contextLength || 0).toLocaleString()}</div>
                  </td>
                  <td className="py-2 px-4 text-sm whitespace-nowrap text-slate-700 dark:text-slate-300">
                    {orModel.pricePerMillionTokens ? (
                      orModel.pricePerMillionTokens.prompt === 0 &&
                      orModel.pricePerMillionTokens.completion === 0 ? (
                        <Trans id="2POOFK" /* Free */ />
                      ) : (
                        <>
                          <p>
                            $
                            {orModel.pricePerMillionTokens.prompt.toLocaleString()}{" "}
                            <Trans id="JpDzEJ" /* / 1M input tokens */ />
                          </p>
                          <p>
                            $
                            {orModel.pricePerMillionTokens.completion.toLocaleString()}{" "}
                            <Trans id="eUWcyZ" /* / 1M output tokens */ />
                          </p>
                        </>
                      )
                    ) : (
                      <Trans id="5ELsGs" /* Pricing varied */ />
                    )}
                  </td>
                </tr>
              ))
            ) : query ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-slate-600 dark:text-slate-400 text-center"
                >
                  <Trans
                    id="EjHlKW"
                    /* No models found for "{query}" */ values={{
                      query,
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
                  <Trans id="1xVZkL" /* No models found */ />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Stack>
    </Column>
  );
}
