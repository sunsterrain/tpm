import { MemoriesHeader } from "./MemoriesHeader.tsx";
import { MemoryGuideDialog } from "./MemoryGuideDialog.tsx";

import { i18n } from "@lingui/core";
import { DEFAULT_MEMORY_SETTINGS } from "./MemoryCommandRuntime.ts";

import { useUserMemories } from "../../services/sync/useUserMemories.ts";
import { useMemo, useState } from "react";

import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.tsx";

import { useMemorySettings } from "./agentPreferences.ts";

function Memories() {
  const tabList = useMemo(
    () => [
      {
        id: "saved",
        label: i18n._({
          id: "4MnNRi" /* Saved Memories */,
        }),
      },
      {
        id: "settings",
        label: i18n._({
          id: "Tz0i8g" /* Settings */,
        }),
      },
    ],
    [],
  );
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const [isOpen, setIsOpen] = useState(false);
  const [memorySettings, setMemorySettings] = useMemorySettings({
    ...DEFAULT_MEMORY_SETTINGS,
  });
  const { userMemories } = useUserMemories();
  const settings = {
    ...DEFAULT_MEMORY_SETTINGS,
    ...(memorySettings || {}),
  };
  const enableGlobal = settings.enableGlobal || settings.enableAgent || settings.enableProject;
  const isMemoryOff = !enableGlobal && !userMemories?.length;
  const isSavedTabHidden = isMemoryOff && selectedTab.id === "saved";
  const enableMemories = () => {
    setMemorySettings((previousMemorySettings) => ({
      ...DEFAULT_MEMORY_SETTINGS,
      ...(previousMemorySettings || {}),
      enableGlobal: true,
      enableAgent: true,
      enableProject: true,
    }));
    setSelectedTab(tabList.find((tab) => tab.id === "settings")!);
  };
  return (
    <ScreenScroller>
      <MemoriesHeader
        setIsOpen={setIsOpen}
        isSavedTabHidden={isSavedTabHidden}
        tabList={tabList}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        isMemoryOff={isMemoryOff}
        enableMemories={enableMemories}
      />
      <MemoryGuideDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        enableGlobal={enableGlobal}
        enableMemories={enableMemories}
      />
    </ScreenScroller>
  );
}

export const MemoriesApi = {
  default: Memories,
};
