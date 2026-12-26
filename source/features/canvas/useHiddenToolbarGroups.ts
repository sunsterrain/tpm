import { useState, useEffect } from "react";

/** Which button groups are in the overflow menu because the toolbar is too narrow for them. */
export function useHiddenToolbarGroups(divRef: { current: any }) {
  const [hiddenActions, setHiddenActions] = useState<any[]>([]);
  useEffect(() => {
    const toolbar = divRef.current;
    const updateItems = () => {
      const hiddenGroupNames = Array.from(toolbar.querySelectorAll("[data-formatting-group]"))
        .filter((item: any) => getComputedStyle(item).display !== "none")
        .map((item: any) => item.dataset.formattingGroup);
      setHiddenActions((previousItems) =>
        previousItems.join(",") === hiddenGroupNames.join(",") ? previousItems : hiddenGroupNames,
      );
    };
    updateItems();
    const resizeObserver = new ResizeObserver(updateItems);
    resizeObserver.observe(toolbar);
    return () => resizeObserver.disconnect();
  }, []);
  return hiddenActions;
}
