import type { Model } from "../../shared/types";
import { Trans, useLingui } from "@lingui/react";
import { filterByTitleSearch } from "../../shared/utils/text.ts";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.tsx";
import { SearchableSelector } from "../../shared/ui/menus/SearchableSelector.tsx";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";
import type { Dispatch, SetStateAction } from "react";

const ELEMENT_IDS = {
  root: "model-select",
  button: "model-select-button",
  input: "model-search-input",
  list: "model-select-options",
  option: "model-picker-model-item",
};

interface ModelSelectorProps {
  model: string;
  setModel: Dispatch<SetStateAction<string>>;
  allModels: Model[];
  disabled?: boolean;
  size?: string;
  fieldVariant?: string;
}

/** Searchable field for choosing one model. */
export function ModelSelector({
  model,
  setModel,
  allModels,
  disabled,
  size = "medium",
  fieldVariant,
}: ModelSelectorProps) {
  const { _: translate } = useLingui();
  return (
    <SearchableSelector
      elementIDs={ELEMENT_IDS}
      options={allModels}
      selectedOption={allModels.find((option) => option.id === model) || allModels[0]}
      onSelect={(option) => setModel(option.id)}
      filterOptions={filterByTitleSearch}
      renderIcon={(option) => (
        <ModelAndProviderIcons
          model={option?.id}
          defaultURL={option?.iconUrl}
          size="rounded-small"
        />
      )}
      openLabel={<Trans id="Open model selection menu" />}
      placeholder={translate(
        allModels.length === 0 ? { id: "Please login to select a model" } : { id: "Search models" },
      )}
      renderEmptyNote={(query) => (
        <SearchEmptyNote>
          <Trans id="Nothing found for" />
          {' "'}
          {query}"
        </SearchEmptyNote>
      )}
      disabled={disabled}
      size={size}
      fieldLook={fieldVariant}
      fieldClassName="w-full pe-8"
      listClassName="z-[210] [--anchor-max-height:388px]"
    />
  );
}
