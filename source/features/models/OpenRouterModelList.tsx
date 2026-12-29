import { Box } from "../../shared/ui/Box.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { Column } from "../../shared/ui/Column.tsx";
import { TableHeaderCell } from "./ui/TableHeaderCell.tsx";
import { PaddedCell } from "./ui/PaddedCell.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import { ModelTableCell } from "./ui/ModelTableCell.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { SetStateAction, ComponentProps } from "react";

function OpenRouterModelTable(props: StackProps) {
  return (
    <Stack
      fullWidth
      textSize="sm"
      className="max-h-[400px]"
      overflow="auto"
      scrollbar
      rounded="xl"
      bordered
      extraClassName="border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

function OpenRouterTableHead(props: ComponentProps<"thead">) {
  return (
    <thead
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white sticky top-0"
      {...props}
    />
  );
}

function OpenRouterModelRow(props: ComponentProps<"tr">) {
  return (
    <tr
      className="border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"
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
  const { _ } = useLingui();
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
            0: matchingModels.length,
            1: models.length,
          }}
        />
      </Text>
      <OpenRouterModelTable>
        <Box as="table" fill="white" minWidth="full" className="dark:bg-slate-800">
          <OpenRouterTableHead>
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
          <Box as="tbody" overflow="yAuto">
            {matchingModels.length > 0 ? (
              matchingModels.map((orModel) => (
                <OpenRouterModelRow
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
                </OpenRouterModelRow>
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
          </Box>
        </Box>
      </OpenRouterModelTable>
    </Column>
  );
}
