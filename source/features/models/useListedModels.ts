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
  matchingModels: any;
  searchText: string;
  showHandle: any;
  allModels: any;
  openedModelOrder: any;
  allModelIDs: any;
}) {
  const listedModels = useMemo(() => {
    if (isSelectingMultiple) return filterByTitleSearch(matchingModels, searchText);
    if (showHandle) {
      const matchingModels = allModels.filter((model: any) => model.installed);
      if (openedModelOrder) {
        matchingModels.sort(
          (left: any, right: any) =>
            openedModelOrder.indexOf(left.id) - openedModelOrder.indexOf(right.id),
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
