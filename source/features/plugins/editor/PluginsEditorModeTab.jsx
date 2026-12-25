import { TabBar } from "../../../shared/ui/TabBar.jsx";
import { WarningNotice } from "../../../shared/ui/WarningNotice.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { HairlineSpan } from "../ui/HairlineSpan.jsx";
import { EditorGroupCaption } from "../ui/EditorGroupCaption.jsx";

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
}) {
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
          setSelectedTab={(selectedTab) => setTabID(selectedTab.id)}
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
