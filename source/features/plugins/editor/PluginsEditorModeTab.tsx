import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { WarningNotice } from "../../../shared/ui/WarningNotice.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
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
    <Stack space="6">
      {isSystemPlugin ? (
        <WarningNotice>
          <Trans
            id="aLYsEA" /* This is a built-in plugin, you can read the details but cannot edit it. If you want to cus... */
          />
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
        <Stack space="4">
          <Column antialiased gap="1">
            <EditorGroupCaption>
              <Trans id="a-arkZ" /* General information */ />
            </EditorGroupCaption>
            {details}
          </Column>
          <HairlineSpan />
          <Column antialiased gap="1">
            <EditorGroupCaption>
              <Trans id="tEYN0-" /* Settings & authentication */ />
            </EditorGroupCaption>
            {userSettings}
            {authentication}
            {permissionList}
          </Column>
          <HairlineSpan />
          <Column antialiased gap="1">
            <EditorGroupCaption>
              <Trans id="TwnPwd" /* Context & functions */ />
            </EditorGroupCaption>
            {context}
            {functions}
          </Column>
        </Stack>
      ) : tabID === "json" ? (
        jsonEditor
      ) : (
        <div>
          <Trans id="DuNZOe" /* Invalid mode */ />
        </div>
      )}
    </Stack>
  );
}
