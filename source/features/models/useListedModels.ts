import type { Model } from "../../shared/types";
import { useMemo } from "react";
import { filterByTitleSearch } from "../../shared/utils/text.ts";

/** The models to show, in order, for the current search and mode. */
export function useListedModels({
  isSelectingMultiple,
  matchingModels,
  searchText,
  showHandle,
  allModels,
  openedModelOrder,
  allModelIDs,
}: {
  isSelectingMultiple: boolean;
  matchingModels: Model[];
  searchText: string;
  showHandle: boolean;
  allModels: Model[];
  openedModelOrder: unknown[] | null;
  allModelIDs: string[];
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
