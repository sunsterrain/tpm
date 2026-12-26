import { Trans, useLingui } from "@lingui/react";
import { filterByTitleSearch } from "../../shared/utils/text.ts";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.jsx";
import { SearchableSelector } from "../../shared/ui/menus/SearchableSelector.jsx";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";

const ELEMENT_IDS = {
  root: "model-select",
  button: "model-select-button",
  input: "model-search-input",
  list: "model-select-options",
  option: "model-picker-model-item",
};

/** Searchable field for choosing one model. */
export function ModelSelector({
  model,
  setModel,
  allModels,
  disabled,
  size = "medium",
  fieldVariant,
}) {
  const { _ } = useLingui();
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
      openLabel={<Trans id="9cUjxN" /* Open model selection menu */ />}
      placeholder={_(
        allModels.length === 0
          ? { id: "aKhyhj" /* Please login to select a model */ }
          : { id: "cxgWdM" /* Search models */ },
      )}
      renderEmptyNote={(query) => (
        <SearchEmptyNote>
          <Trans id="ensdru" /* Nothing found for */ />
          {' "'}
          {query}"
        </SearchEmptyNote>
      )}
      disabled={disabled}
      size={size}
      fieldProps={{ fullWidth: true, pe: "8", look: fieldVariant }}
      listProps={{ layer: "210", maxHeight: "388px" }}
    />
  );
}
