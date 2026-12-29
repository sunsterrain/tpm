import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { WarningNotice } from "../../../shared/ui/WarningNotice.tsx";
import { Trans } from "@lingui/react";

import { HairlineSpan } from "../ui/HairlineSpan.tsx";
import { EditorGroupCaption } from "../ui/EditorGroupCaption.tsx";
import type { Plugin } from "../../../shared/types";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface PluginsEditorModeTabProps {
  details: ReactNode;
  userSettings: ReactNode;
  authentication: ReactNode;
  permissionList: ReactNode;
  context: ReactNode;
  functions: ReactNode;
  jsonEditor: ReactNode;
  isSystemPlugin: boolean;
  plugin: Plugin;
  tabList: { id: string; label: string }[];
  tabID: string;
  setTabID: Dispatch<SetStateAction<string>>;
  loading: boolean;
}

export function PluginsEditorModeTab({
  details,
  userSettings,
  authentication,
  permissionList,
  context,
  functions,
  jsonEditor,
  isSystemPlugin,
  plugin,
  tabList,
  tabID,
  setTabID,
  loading,
}: PluginsEditorModeTabProps) {
  return (
    <div className="space-y-6">
      {isSystemPlugin ? (
        <WarningNotice>
          <Trans id="This is a built-in plugin, you can read the details but cannot edit it. If you want to customize it, you can duplicate and then edit the duplicated version." />
        </WarningNotice>
      ) : null}
      {plugin.system ? null : (
        <TabBar
          data-element-id="plugins-editor-mode-tab"
          tabList={tabList}
          selectedTab={tabList.find((tab) => tab.id === tabID)}
          setSelectedTab={(selectedTab: any) => setTabID(selectedTab.id)}
          disabled={loading}
        />
      )}
      {tabID === "manually" ? (
        <div className="space-y-4">
          <div className="flex flex-col antialiased gap-1">
            <EditorGroupCaption>
              <Trans id="General information" />
            </EditorGroupCaption>
            {details}
          </div>
          <HairlineSpan />
          <div className="flex flex-col antialiased gap-1">
            <EditorGroupCaption>
              <Trans id={"Settings & authentication"} />
            </EditorGroupCaption>
            {userSettings}
            {authentication}
            {permissionList}
          </div>
          <HairlineSpan />
          <div className="flex flex-col antialiased gap-1">
            <EditorGroupCaption>
              <Trans id={"Context & functions"} />
            </EditorGroupCaption>
            {context}
            {functions}
          </div>
        </div>
      ) : tabID === "json" ? (
        jsonEditor
      ) : (
        <div>
          <Trans id="Invalid mode" />
        </div>
      )}
    </div>
  );
}
