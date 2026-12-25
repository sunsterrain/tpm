import { Text } from "../../shared/ui/Text.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Column } from "../../shared/ui/Column.jsx";
import { TableHeaderCell } from "./ui/TableHeaderCell.jsx";
import { PaddedCell } from "./ui/PaddedCell.jsx";
import { TableCell } from "../../shared/ui/TableCell.jsx";
import { ModelTableCell } from "./ui/ModelTableCell.jsx";
import {
  ModelsOpenrouterModelItemtr,
  OpenRouterModelTable,
  OpenRouterTableHead,
} from "./ModelsOpenrouterSearchInputElements.jsx";

export function ModelsOpenrouterSearchInput({ models, selectedOrModels, setSelectedOrModels }) {
  const { _ } = useLingui();
  const [query, setQuery] = useState("");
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
        onChange={(event) => setQuery(event.target.value)}
      />
      <Text as="div" scale="xs" tone="body">
        <Trans
          id="_-P8vA"
          /* Showing {0} of {1} models */ values={{
            0: selectedOrModels2.length,
            1: models.length,
          }}
        />
      </Text>
      <OpenRouterModelTable>
        <table className="min-w-full bg-white dark:bg-slate-800">
          <OpenRouterTableHead>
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
          </OpenRouterTableHead>
          <tbody className="overflow-y-auto">
            {selectedOrModels2.length > 0 ? (
              selectedOrModels2.map((orModel) => (
                <ModelsOpenrouterModelItemtr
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
                    <Text as="div" tone="strong" weight="medium">
                      {orModel.title}
                    </Text>
                    <Text as="div" scale="xs" tone="soft">
                      {orModel.modelID}
                    </Text>
                  </PaddedCell>
                  <ModelTableCell>
                    <div>{(orModel.contextLength || 0).toLocaleString()}</div>
                  </ModelTableCell>
                  <ModelTableCell nowrap>
                    {orModel.pricePerMillionTokens ? (
                      orModel.pricePerMillionTokens.prompt === 0 &&
                      orModel.pricePerMillionTokens.completion === 0 ? (
                        <Trans id="2POOFK" /* Free */ />
                      ) : (
                        <>
                          <p>
                            ${orModel.pricePerMillionTokens.prompt.toLocaleString()}{" "}
                            <Trans id="JpDzEJ" /* / 1M input tokens */ />
                          </p>
                          <p>
                            ${orModel.pricePerMillionTokens.completion.toLocaleString()}{" "}
                            <Trans id="eUWcyZ" /* / 1M output tokens */ />
                          </p>
                        </>
                      )
                    ) : (
                      <Trans id="5ELsGs" /* Pricing varied */ />
                    )}
                  </ModelTableCell>
                </ModelsOpenrouterModelItemtr>
              ))
            ) : query ? (
              <tr>
                <TableCell colSpan={4} tone="body" layout="center" padding="4">
                  <Trans
                    id="EjHlKW"
                    /* No models found for "{query}" */ values={{
                      query,
                    }}
                  />
                </TableCell>
              </tr>
            ) : (
              <tr>
                <TableCell colSpan={4} tone="body" layout="center" padding="4">
                  <Trans id="1xVZkL" /* No models found */ />
                </TableCell>
              </tr>
            )}
          </tbody>
        </table>
      </OpenRouterModelTable>
    </Column>
  );
}
