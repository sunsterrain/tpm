import { useMemo } from "react";
import { filterByTitleSearch } from "../../shared/utils/text.js";

/** The models to show, in order, for the current search and mode. */
export function useListedModels({
  isSelectingMultiple,
  matchingModels,
  searchText,
  showHandle,
  allModels,
  openedModelOrder,
  allModelIDs,
}) {
  const listedModels = useMemo(() => {
    if (isSelectingMultiple) return filterByTitleSearch(matchingModels, searchText);
    if (showHandle) {
      const matchingModels = allModels.filter((model) => model.installed);
      if (openedModelOrder) {
        matchingModels.sort(
          (left, right) => openedModelOrder.indexOf(left.id) - openedModelOrder.indexOf(right.id),
        );
      }
      return matchingModels;
    }
    return filterByTitleSearch(
      [...allModels].sort(
        (left, right) => allModelIDs.indexOf(left.id) - allModelIDs.indexOf(right.id),
      ),
      searchText,
    );
  }, [
    allModels,
    searchText,
    isSelectingMultiple,
    matchingModels,
    showHandle,
    openedModelOrder,
    allModelIDs,
  ]);
  return listedModels;
}
