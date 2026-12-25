import { PrefixedSelect } from "../../ui/PrefixedSelect.jsx";
import "../../ui/ThemedBadge.jsx";
import { StyledTextarea } from "../../ui/StyledTextarea.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { PluginsPermissionCheckboxView } from "../../Plugins.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { DynamicContextEndpointEditor } from "../../agents/DynamicContextEndpointEditor.jsx";
import {
  tryParseJson,
  EXAMPLE_USER_SETTINGS,
  validateUserSettings,
  createNewFunction,
} from "../../ChatUtilities.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import {
  WARNING_NOTICE_CLASS,
  MUTED_TEXT_CLASS,
  LINK_BUTTON_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { FormLabel } from "../../components/ui/FormLabel.jsx";
import { InlineLink } from "../../components/ui/InlineLink.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { TextLinkButton } from "../../components/ui/TextLinkButton.jsx";
import { WarningNotice } from "../../components/ui/WarningNotice.jsx";
import { Trans } from "@lingui/react";
import { ParserOverridingErrorMessageView } from "../ParserOverridingErrorMessageView.jsx";
import { PluginsOauthDocsLink } from "../PluginsOauthDocsLink.jsx";
import { PluginFunctions } from "../PluginFunctions.jsx";
import { PluginsJsonDocsLink } from "../PluginsJsonDocsLink.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { PluginsEditorSectionItem } from "../../components/Plugins/PluginsEditorSectionItem.jsx";
import { PluginsEditorSectionToggleButton } from "../../components/Plugins/PluginsEditorSectionToggleButton.jsx";
import { CoverImage } from "../../components/common/CoverImage.jsx";
import { HairlineSpan } from "../../components/common/HairlineSpan.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { SettingsSectionSummary } from "../../components/blocks/SettingsSectionSummary.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function PluginsEditorModeTab({
  isSystemPlugin,
  plugin,
  tabList,
  tabID,
  setText,
  loading,
  readOnly,
  _,
  pluginTitle,
  setState,
  src,
  handleUploaded,
  overviewMarkdown,
  setState2,
  json,
  links,
  setState3,
  mapped,
  authenticationType,
  setState4,
  oauthConfig,
  setOauthConfig,
  setSharedOAuthConnectionID,
  sharedOAuthConnectionID,
  sharedOAuthConnections,
  isAdmin,
  showTypingMindCustomAds,
  permissions,
  setPermissions,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  additionalVariables,
  getPluginFunctions,
  runTestHttpAction,
  pluginFunctionID,
  pluginFunctions,
  setState5,
  setState6,
  pluginJSON,
  setState7: setValue,
  error,
  setError,
  extraHTTPActionVariables,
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
          setSelectedTab={(selectedTab) => setText(selectedTab.id)}
          disabled={loading}
        />
      )}
      {tabID === "manually" ? (
        <Stack space="4">
          <Column antialiased gap="1">
            <Paragraph
              px="2"
              scale="sm"
              weight="semibold"
              className="text-slate-500"
            >
              <Trans id="a-arkZ" /* General information */ />
            </Paragraph>
            <PluginsEditorSectionItem
              data-element-key="name-description"
              open={true}
            >
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="vDh3Tu" /* Plugin name & description */ />
                </span>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <Stack space="2">
                  <WrappingRow className="items-baseline" gapX="2">
                    <FormLabel htmlFor="plugin-name">
                      <Trans id="OQiR6L" /* Plugin name */ />
                      {" *"}
                    </FormLabel>
                    <MutedText as="span">
                      (<Trans id="Cq1WP6" /* 4 words or less recommended */ />)
                    </MutedText>
                  </WrappingRow>
                  <StyledTextInput
                    data-element-id="plugins-editor-name-input"
                    id="plugin-name"
                    disabled={loading || readOnly}
                    placeholder={_({
                      id: "LnnVIT" /* Web Search */,
                    })}
                    autoComplete="off"
                    value={pluginTitle}
                    onChange={(event) => setState(event.target.value)}
                  />
                </Stack>
                <Row align="start" gap="4">
                  <div className="w-[72px] h-[72px] shrink-0 rounded-xl bg-slate-100 dark:bg-white/10 overflow-hidden flex items-center justify-center text-slate-400">
                    {src ? (
                      <CoverImage
                        src={src}
                        alt={_({
                          id: "yWuxBW" /* Plugin Icon */,
                        })}
                      />
                    ) : (
                      <PluginIcon size="medium" />
                    )}
                  </div>
                  <Stack minZero grow space="2">
                    <WrappingRow className="items-baseline" gapX="2">
                      <FormLabel htmlFor="plugin-icon-url">
                        <Trans id="bd1Kuw" /* Icon URL */ />
                      </FormLabel>
                      <MutedText as="span">
                        <Trans id="aBx50I" /* (128x128 recommended) */ />
                      </MutedText>
                    </WrappingRow>
                    <Column responsiveRow className="sm:items-center" gap="2">
                      <StyledTextInput
                        data-element-id="plugins-editor-icon-url-input"
                        id="plugin-icon-url"
                        disabled={loading || readOnly}
                        placeholder={_({
                          id: "0X8rUE" /* https://... */,
                        })}
                        autoComplete="off"
                        value={src}
                        onChange={(event) => handleUploaded(event.target.value)}
                      />
                      <ImageUploader
                        onUploaded={handleUploaded}
                        disabled={loading || readOnly}
                      />
                    </Column>
                  </Stack>
                </Row>
                <Stack space="2">
                  <div>
                    <WrappingRow className="items-baseline" gapX="2">
                      <FormLabel htmlFor="plugin-overview">
                        <Trans id="6_dCYd" /* Overview */ />
                      </FormLabel>
                      <MutedText as="span">
                        <Trans id="qz2cv8" /* (Markdown supported) */ />
                      </MutedText>
                    </WrappingRow>
                    <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                      <Trans
                        id="i5udnt" /* Describe to the users what your plugin does and how to use it with examples. */
                      />
                    </Stack>
                  </div>
                  <StyledTextarea
                    data-element-id="plugins-editor-overview-textarea"
                    id="plugin-overview"
                    disabled={loading || readOnly}
                    placeholder={_({
                      id: "F1uW_d" /* This plugin allows you to search the web... */,
                    })}
                    autoComplete="off"
                    value={overviewMarkdown}
                    onChange={(event) => setState2(event.target.value)}
                    rows={5}
                  />
                </Stack>
              </Stack>
            </PluginsEditorSectionItem>
          </Column>
          <HairlineSpan />
          <Column antialiased gap="1">
            <Paragraph
              px="2"
              scale="sm"
              weight="semibold"
              className="text-slate-500"
            >
              <Trans id="tEYN0-" /* Settings & authentication */ />
            </Paragraph>
            <PluginsEditorSectionItem data-element-key="user-settings">
              <SettingsSectionSummary
                title={<Trans id="lcDO4m" /* User settings */ />}
              >
                {tryParseJson(json)?.length ? (
                  <Trans
                    id="OgxyfT"
                    /* {0} settings */ values={{
                      0: tryParseJson(json).length,
                    }}
                  />
                ) : (
                  _({
                    id: "EdQY6l" /* None */,
                  })
                )}
              </SettingsSectionSummary>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <MutedText>
                  <Trans
                    id="ikLQLQ"
                    /* User-specific settings that will be passed to the plugin when it is called. Must be a vali... */ components={{
                      0: (
                        <InlineLink
                          data-element-id="plugins-editor-user-settings-docs-link"
                          href={links?.pluginsDocs || "/plugins-docs"}
                          target="_blank"
                          rel="noreferrer"
                        />
                      ),
                    }}
                  />
                </MutedText>
                <div>
                  <TextLinkButton
                    data-element-id="plugins-editor-fill-example-settings-button"
                    type="button"
                    onClick={() => {
                      if (
                        !json?.trim() ||
                        window.confirm(
                          _({
                            id: "QhTPx2" /* This will replace your existing user settings. Are you sure? */,
                          }),
                        )
                      ) {
                        setState3(
                          JSON.stringify(EXAMPLE_USER_SETTINGS, null, 2),
                        );
                      }
                    }}
                    className="ms-auto flex items-end mb-2"
                    disabled={loading || readOnly}
                  >
                    <Trans id="GSpCHF" /* Fill example user settings */ />
                  </TextLinkButton>
                  <StyledTextarea
                    data-element-id="plugins-editor-user-settings-textarea"
                    id="plugin-user-settings"
                    disabled={loading || readOnly}
                    placeholder={_({
                      id: "Yj2_Tk" /* Add your JSON here... */,
                    })}
                    autoComplete="off"
                    rows={5}
                    value={json}
                    onChange={(event) => setState3(event.target.value)}
                  />
                  <ParserOverridingErrorMessageView
                    json={json}
                    parser={(json) => validateUserSettings(JSON.parse(json))}
                  />
                </div>
              </Stack>
            </PluginsEditorSectionItem>
            <PluginsEditorSectionItem data-element-key="authentication">
              <SettingsSectionSummary
                title={<Trans id="P8fBlG" /* Authentication */ />}
              >
                {mapped.find((item) => item.value === authenticationType)
                  ?.label ||
                  _({
                    id: "EdQY6l" /* None */,
                  })}
              </SettingsSectionSummary>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <PrefixedSelect
                  data-element-id="plugins-editor-auth-type-select"
                  value={authenticationType}
                  onChange={(event) => setState4(event.target.value)}
                  disabled={loading || readOnly}
                  options={mapped}
                />
                {authenticationType === "AUTH_TYPE_NONE" ? null : (
                  <div className="ms-1.5 border-s border-slate-200 ps-4 dark:border-white/10">
                    {authenticationType === "AUTH_TYPE_OAUTH" ? (
                      <Stack space="2">
                        <Stack
                          mt="1"
                          className={joinClassNames(MUTED_TEXT_CLASS)}
                        >
                          <Trans
                            id="p_gs19" /* Set up your OAuth connection for this plugin. The user will need to authenticate before us... */
                          />
                        </Stack>
                        <PluginsOauthDocsLink
                          links={links}
                          oauthConfig={oauthConfig}
                          onUpdated={(event, sharedOAuthConnectionID) => {
                            setOauthConfig(event);
                            setSharedOAuthConnectionID(sharedOAuthConnectionID);
                          }}
                          sharedOAuthConnectionID={sharedOAuthConnectionID}
                          sharedOAuthConnections={sharedOAuthConnections}
                          isAdmin={isAdmin}
                        />
                      </Stack>
                    ) : authenticationType === "AUTH_TYPE_API_KEY" ? (
                      <Stack
                        space="2"
                        className={joinClassNames(WARNING_NOTICE_CLASS)}
                      >
                        <Stack weight="semibold">
                          <Trans id="CcJuiO" /* API Key Authentication */ />
                        </Stack>
                        <div>
                          <Trans
                            id="ELgLcF"
                            /* Use <0>User Settings</0> and <1>Variables</1> to setup API Key for this plugin (<2>learn h... */ components={{
                              0: <b />,
                              1: <b />,
                              2: (
                                <InlineLink
                                  data-element-id="plugins-editor-api-key-docs-link"
                                  target="_blank"
                                  rel="noreferrer"
                                  href="https://docs.typingmind.com/plugins/build-a-typingmind-plugin#0e3d2ca8c78f4b62b1a8504957bbb268"
                                />
                              ),
                            }}
                          />{" "}
                          {showTypingMindCustomAds ? (
                            <span>
                              <Trans
                                id="C15I8F"
                                /* The plugin's users (you or someone else) will need to provide the API Key under the Settin... */ components={{
                                  0: (
                                    <InlineLink
                                      data-element-id="plugins-editor-teams-link"
                                      href="https://custom.typingmind.com/?utm_source=plugin_oauth"
                                      target="_blank"
                                      rel="noreferrer"
                                    />
                                  ),
                                  1: (
                                    <InlineLink
                                      data-element-id="plugins-editor-oauth-docs-link"
                                      target="_blank"
                                      rel="noreferrer"
                                      href="https://docs.typingmind.com/plugins/build-a-typingmind-plugin#0e3d2ca8c78f4b62b1a8504957bbb268"
                                    />
                                  ),
                                }}
                              />
                            </span>
                          ) : null}
                        </div>
                      </Stack>
                    ) : null}
                  </div>
                )}
              </Stack>
            </PluginsEditorSectionItem>
            <PluginsEditorSectionItem data-element-key="permissions">
              <SettingsSectionSummary
                title={<Trans id="9cDpsw" /* Permissions */ />}
              >
                {permissions.length ? (
                  <Trans
                    id="dB_Iw4"
                    /* {0} permissions */ values={{
                      0: permissions.length,
                    }}
                  />
                ) : (
                  _({
                    id: "EdQY6l" /* None */,
                  })
                )}
              </SettingsSectionSummary>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <MutedText>
                  <Trans
                    id="iYKV2o" /* Allow plugin code to access some user data during the conversation. You can use this to re... */
                  />
                </MutedText>
                <PluginsPermissionCheckboxView
                  permissions={permissions}
                  setPermissions={setPermissions}
                  disabled={loading || readOnly}
                />
              </Stack>
            </PluginsEditorSectionItem>
          </Column>
          <HairlineSpan />
          <Column antialiased gap="1">
            <Paragraph
              px="2"
              scale="sm"
              weight="semibold"
              className="text-slate-500"
            >
              <Trans id="TwnPwd" /* Context & functions */ />
            </Paragraph>
            <PluginsEditorSectionItem data-element-key="context">
              <SettingsSectionSummary
                title={<Trans id="M73whl" /* Context */ />}
              >
                {dynamicContextEndpoints.length ? (
                  <Trans
                    id="6ki7F2"
                    /* {0} items */ values={{
                      0: dynamicContextEndpoints.length,
                    }}
                  />
                ) : (
                  _({
                    id: "EdQY6l" /* None */,
                  })
                )}
              </SettingsSectionSummary>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <MutedText>
                  <Trans
                    id="ChOctX" /* Provide additional context and instructions to the AI's context. This works in combination... */
                  />
                </MutedText>
                <DynamicContextEndpointEditor
                  showTips={false}
                  defaultSource="static"
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  hasCharacterIDVariable={false}
                  disabled={loading || readOnly}
                  additionalVariables={additionalVariables}
                />
              </Stack>
            </PluginsEditorSectionItem>
            <PluginsEditorSectionItem data-element-key="functions">
              <SettingsSectionSummary
                title={<Trans id="xbRJgw" /* Plugin functions */ />}
              >
                <Trans
                  id="EXq5NQ"
                  /* {0} functions */ values={{
                    0: getPluginFunctions.length,
                  }}
                />
              </SettingsSectionSummary>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <MutedText>
                  <Trans
                    id="2xo_Qy" /* Define the functions of this plugin. This can be a JavaScript code, HTTP request, or an MC... */
                  />
                </MutedText>
                <Stack space="4">
                  {getPluginFunctions.map((pluginFunction) => (
                    <PluginFunctions
                      pluginFunction={pluginFunction}
                      disabled={loading || readOnly}
                      availableVariables={additionalVariables}
                      links={links}
                      runTestHttpAction={runTestHttpAction}
                      defaultExpanded={pluginFunction.id === pluginFunctionID}
                      onChange={(event) => {
                        if (
                          pluginFunction.id !== "LEGACY_DEFAULT_FUNCTION" ||
                          pluginFunctions.find(
                            (pluginFunction) =>
                              pluginFunction.id === "LEGACY_DEFAULT_FUNCTION",
                          )
                        ) {
                          setState5((items) =>
                            items.map((existingItem) =>
                              existingItem.id === event.id
                                ? event
                                : existingItem,
                            ),
                          );
                        } else {
                          setState5((items) => [...items, event]);
                        }
                      }}
                      onDelete={() => {
                        setState5((items) =>
                          items.filter(
                            (candidateFunction) =>
                              candidateFunction.id !== pluginFunction.id,
                          ),
                        );
                      }}
                      showDeleteButton={
                        getPluginFunctions.length > 1 && !readOnly
                      }
                      key={pluginFunction.id}
                    />
                  ))}
                </Stack>
                <Button
                  data-element-id="plugins-editor-add-function-button"
                  type="button"
                  onClick={() => {
                    const newFunction = createNewFunction();
                    setState6(newFunction.id);
                    setState5((items) => [...items, newFunction]);
                  }}
                  layout="inlineRow"
                  gap="1.5"
                  className={joinClassNames(LINK_BUTTON_CLASS)}
                  disabled={loading || readOnly}
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>
                    <Trans id="BNsYjM" /* Add new function */ />
                  </span>
                </Button>
              </Stack>
            </PluginsEditorSectionItem>
          </Column>
        </Stack>
      ) : tabID === "json" ? (
        <PluginsJsonDocsLink
          json={pluginJSON}
          setValue={setValue}
          error={error}
          setError={setError}
          extraHTTPActionVariables={extraHTTPActionVariables}
          testFunction={runTestHttpAction}
        />
      ) : (
        <div>
          <Trans id="DuNZOe" /* Invalid mode */ />
        </div>
      )}
    </Stack>
  );
}
