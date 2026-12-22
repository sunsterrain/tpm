import * as React from "react";
import { isHtmlOrMarkdownToolMessage } from "../../ChatUtilities.jsx";
import { PluginIdentity } from "../../plugins/PluginIdentity.jsx";
function useArtifactSelection({
  messages: messages2,
  selectedArtifactID,
  autoOpenEnabled,
  onSelect,
  onClose,
}) {
  let ref3 = React.useRef(false),
    items = React.useMemo(
      () =>
        messages2
          .flatMap((item) =>
            item.type === "tm_multi_responses"
              ? item.responses.flatMap((response2) => response2.messages)
              : item,
          )
          .filter(isHtmlOrMarkdownToolMessage),
      [messages2],
    ),
    value6 = React.useMemo(() => {
      let map = new Map();
      for (let index = items.length - 1; index >= 0; index--) {
        let item = items[index],
          PluginIdentityResult = PluginIdentity(item),
          items2 = map.get(PluginIdentityResult);
        items2 ? items2.unshift(item) : map.set(PluginIdentityResult, [item]);
      }
      return map;
    }, [items]),
    value14 = React.useMemo(() => {
      let map = new Map();
      for (let item of value6.values())
        item.forEach((item2, index) => {
          map.set(item2.uuid, {
            versionNumber: index + 1,
            versionCount: item.length,
          });
        });
      return map;
    }, [value6]),
    value15 = React.useCallback(
      (value16) => {
        items.some((item) => item.uuid === value16) && onSelect(value16);
      },
      [items, onSelect],
    ),
    value17 = React.useCallback(() => {
      ref3.current = true;
    }, []);
  React.useEffect(() => {
    if (ref3.current) {
      ref3.current = false;
      items.length &&
        autoOpenEnabled &&
        window.innerWidth >= 1024 &&
        onSelect(items[items.length - 1].uuid);
    }
  }, [items, autoOpenEnabled, onSelect]);
  let value18 = selectedArtifactID
    ? items.find((item) => item.uuid === selectedArtifactID) ||
      items[items.length - 1]
    : null;
  React.useEffect(() => {
    selectedArtifactID &&
      (value18
        ? value18.uuid !== selectedArtifactID && onSelect(value18.uuid)
        : onClose());
  }, [selectedArtifactID, value18, onSelect, onClose]);
  return {
    selectedArtifact: value18,
    artifactsGroupsMap: value6,
    artifactVersions: value14,
    selectArtifact: value15,
    showNextLatestArtifact: value17,
  };
}
export { useArtifactSelection };
