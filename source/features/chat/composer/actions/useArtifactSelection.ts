import type { ModelBranch } from "../../../../shared/types";
import type { Message } from "../../../../shared/types";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { isHtmlOrMarkdownToolMessage } from "../../conversation/messages.ts";
import { PluginIdentity } from "../../../plugins/PluginIdentity.ts";

export function useArtifactSelection({
  messages,
  selectedArtifactID,
  autoOpenEnabled,
  onSelect,
  onClose,
}: {
  messages: Message[];
  selectedArtifactID: any;
  autoOpenEnabled: any;
  onSelect: (...args: any[]) => any;
  onClose: (...args: any[]) => any;
}) {
  const shouldShowLatest = useRef(false);
  const items = useMemo(
    () =>
      messages
        .flatMap((message: Message) =>
          message.type === "tm_multi_responses"
            ? message.responses!.flatMap((response: ModelBranch) => response.messages)
            : message,
        )
        .filter(isHtmlOrMarkdownToolMessage),
    [messages],
  );
  const artifactsGroupsMap = useMemo(() => {
    const map = new Map<any, any>();
    for (let index = items.length - 1; index >= 0; index--) {
      const item = items[index];
      const artifactGroupID = PluginIdentity(item);
      const versions = map.get(artifactGroupID);
      if (versions) {
        versions.unshift(item);
      } else {
        map.set(artifactGroupID, [item]);
      }
    }
    return map;
  }, [items]);
  const artifactVersions = useMemo(() => {
    const map = new Map<any, any>();
    for (const artifactsGroup of artifactsGroupsMap.values())
      artifactsGroup.forEach((artifact: any, index: number) => {
        map.set(artifact.uuid, {
          versionNumber: index + 1,
          versionCount: artifactsGroup.length,
        });
      });
    return map;
  }, [artifactsGroupsMap]);
  const selectArtifact = useCallback(
    (uuid: any) => {
      if (items.some((item: any) => item.uuid === uuid)) {
        onSelect(uuid);
      }
    },
    [items, onSelect],
  );
  const showNextLatestArtifact = useCallback(() => {
    shouldShowLatest.current = true;
  }, []);
  useEffect(() => {
    if (shouldShowLatest.current) {
      shouldShowLatest.current = false;
      if (items.length && autoOpenEnabled && window.innerWidth >= 1024) {
        onSelect(items[items.length - 1].uuid);
      }
    }
  }, [items, autoOpenEnabled, onSelect]);
  const selectedArtifact = selectedArtifactID
    ? items.find((item: any) => item.uuid === selectedArtifactID) || items[items.length - 1]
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
