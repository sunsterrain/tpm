import { useCallback, useEffect, useMemo, useRef } from "react";
import { isHtmlOrMarkdownToolMessage } from "../../ChatUtilities.jsx";
import { PluginIdentity } from "../../plugins/PluginIdentity.jsx";
function useArtifactSelection({
  messages,
  selectedArtifactID,
  autoOpenEnabled,
  onSelect,
  onClose,
}) {
  const ref3 = useRef(false);
  const items = useMemo(
    () =>
      messages
        .flatMap((message) =>
          message.type === "tm_multi_responses"
            ? message.responses.flatMap((response) => response.messages)
            : message,
        )
        .filter(isHtmlOrMarkdownToolMessage),
    [messages],
  );
  const artifactsGroupsMap = useMemo(() => {
    const map = new Map();
    for (let index = items.length - 1; index >= 0; index--) {
      const item = items[index];
      const PluginIdentityResult = PluginIdentity(item);
      const items2 = map.get(PluginIdentityResult);
      if (items2) {
        items2.unshift(item);
      } else {
        map.set(PluginIdentityResult, [item]);
      }
    }
    return map;
  }, [items]);
  const artifactVersions = useMemo(() => {
    const map = new Map();
    for (const artifactsGroup of artifactsGroupsMap.values())
      artifactsGroup.forEach((item2, index) => {
        map.set(item2.uuid, {
          versionNumber: index + 1,
          versionCount: artifactsGroup.length,
        });
      });
    return map;
  }, [artifactsGroupsMap]);
  const selectArtifact = useCallback(
    (uuid) => {
      if (items.some((item) => item.uuid === uuid)) {
        onSelect(uuid);
      }
    },
    [items, onSelect],
  );
  const showNextLatestArtifact = useCallback(() => {
    ref3.current = true;
  }, []);
  useEffect(() => {
    if (ref3.current) {
      ref3.current = false;
      if (items.length && autoOpenEnabled && window.innerWidth >= 1024) {
        onSelect(items[items.length - 1].uuid);
      }
    }
  }, [items, autoOpenEnabled, onSelect]);
  const selectedArtifact = selectedArtifactID
    ? items.find((item) => item.uuid === selectedArtifactID) ||
      items[items.length - 1]
    : null;
  useEffect(() => {
    if (selectedArtifactID) {
      if (selectedArtifact) {
        if (selectedArtifact.uuid !== selectedArtifactID) {
          onSelect(selectedArtifact.uuid);
        }
      } else {
        onClose();
      }
    }
  }, [selectedArtifactID, selectedArtifact, onSelect, onClose]);
  return {
    selectedArtifact,
    artifactsGroupsMap,
    artifactVersions,
    selectArtifact,
    showNextLatestArtifact,
  };
}
export { useArtifactSelection };
