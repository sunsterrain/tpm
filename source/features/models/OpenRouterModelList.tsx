import { type ComponentProps, type SetStateAction, useMemo, useState } from "react";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { useLingui, Trans } from "@lingui/react";

import { TableHeaderCell } from "./ui/TableHeaderCell.tsx";
import { PaddedCell } from "./ui/PaddedCell.tsx";

import { ModelTableCell } from "./ui/ModelTableCell.tsx";

function OpenRouterModelTable(props: ComponentProps<"div">) {
  return (
    <div
      className="w-full text-sm max-h-[400px] overflow-auto custom-scrollbar rounded-xl border border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

interface OpenRouterModelListProps {
  models: any[];
  selectedOrModels: any[];
  setSelectedOrModels: (matchingModels: any[] | SetStateAction<any[]>) => void;
}

export function OpenRouterModelList({
  models,
  selectedOrModels,
  setSelectedOrModels,
}: OpenRouterModelListProps) {
  const { _: translate } = useLingui();
  const [query, setQuery] = useState("");
  const matchingModels = useMemo(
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
    matchingModels.length > 0 &&
    matchingModels.every((orModel) => selectedOrModels.includes(orModel));
  return (
    <div className="flex flex-col w-full gap-3">
      <SearchInput
        data-element-id="models-openrouter-search-input"
        placeholder={translate("Search models")}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="text-xs text-slate-600 dark:text-slate-400">
        <Trans
          id="Showing {0} of {1} models"
          values={{
            0: matchingModels.length,
            1: models.length,
          }}
        />
      </div>
      <OpenRouterModelTable>
        <table className="bg-white min-w-full dark:bg-slate-800">
          <thead className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white sticky top-0">
            <tr>
              <TableHeaderCell>
                <LabeledCheckbox
                  data-element-id="models-openrouter-select-all-checkbox"
                  checked={isChecked}
                  onChange={(event) => {
                    if (event.target.checked) {
                      setSelectedOrModels(matchingModels);
                    } else {
                      setSelectedOrModels([]);
                    }
                  }}
                />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="Name" />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="Context Length" />
              </TableHeaderCell>
              <TableHeaderCell>
                <Trans id="Price" />
              </TableHeaderCell>
            </tr>
          </thead>
          <tbody className="overflow-y-auto">
            {matchingModels.length > 0 ? (
              matchingModels.map((orModel) => (
                <tr
                  className="border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"
                  data-element-id="models-openrouter-model-item"
                  data-element-key={orModel.modelID}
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
                    <div className="text-slate-900 dark:text-white font-medium">
                      {orModel.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {orModel.modelID}
                    </div>
                  </PaddedCell>
                  <ModelTableCell>
                    <div>{(orModel.contextLength || 0).toLocaleString()}</div>
                  </ModelTableCell>
                  <ModelTableCell className="whitespace-nowrap">
                    {orModel.pricePerMillionTokens ? (
                      orModel.pricePerMillionTokens.prompt === 0 &&
                      orModel.pricePerMillionTokens.completion === 0 ? (
                        <Trans id="Free" />
                      ) : (
                        <>
                          <p>
                            ${orModel.pricePerMillionTokens.prompt.toLocaleString()}{" "}
                            <Trans id="/ 1M input tokens" />
                          </p>
                          <p>
                            ${orModel.pricePerMillionTokens.completion.toLocaleString()}{" "}
                            <Trans id="/ 1M output tokens" />
                          </p>
                        </>
                      )
                    ) : (
                      <Trans id="Pricing varied" />
                    )}
                  </ModelTableCell>
                </tr>
              ))
            ) : query ? (
              <tr>
                <td colSpan={4} className="text-slate-600 dark:text-slate-400 text-center p-4">
                  <Trans
                    id={'No models found for "{query}"'}
                    values={{
                      query,
                    }}
                  />
                </td>
              </tr>
            ) : (
              <tr>
                <td colSpan={4} className="text-slate-600 dark:text-slate-400 text-center p-4">
                  <Trans id="No models found" />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </OpenRouterModelTable>
    </div>
  );
}
