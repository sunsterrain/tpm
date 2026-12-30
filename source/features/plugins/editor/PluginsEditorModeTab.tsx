import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { Trans } from "@lingui/react";

import { HairlineSpan } from "../ui/HairlineSpan.tsx";
import { EditorGroupCaption } from "../ui/EditorGroupCaption.tsx";
import type { Plugin } from "../../../shared/types";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { Notice } from "../../../shared/ui/Notice.tsx";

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
        <Notice tone="warning">
          <Trans id="This is a built-in plugin, you can read the details but cannot edit it. If you want to customize it, you can duplicate and then edit the duplicated version." />
        </Notice>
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
          <EditorGroup caption={<Trans id="General information" />}>{details}</EditorGroup>
          <HairlineSpan />
          <EditorGroup caption={<Trans id={"Settings & authentication"} />}>
            {userSettings}
            {authentication}
            {permissionList}
          </EditorGroup>
          <HairlineSpan />
          <EditorGroup caption={<Trans id={"Context & functions"} />}>
            {context}
            {functions}
          </EditorGroup>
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

function EditorGroup({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col antialiased gap-1">
      <EditorGroupCaption>{caption}</EditorGroupCaption>
      {children}
    </div>
  );
}
