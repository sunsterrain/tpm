import { PrefixedSelect } from "../../ui/PrefixedSelect.jsx";
import { ThemedBadge } from "../../ui/ThemedBadge.jsx";
import { StyledTextarea } from "../../ui/StyledTextarea.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { PluginsPermissionCheckboxView } from "../../Plugins.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { DynamicContextEndpointEditor } from "../../agents/DynamicContextEndpointEditor.jsx";
import {
  joinClassNames,
  tryParseJson,
  EXAMPLE_USER_SETTINGS,
  validateUserSettings,
  createNewFunction,
} from "../../ChatUtilities.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import {
  WARNING_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
  MUTED_TEXT_CLASS,
  INLINE_LINK_CLASS,
  LINK_BUTTON_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { Trans } from "@lingui/react";
import { ParserOverridingErrorMessageView } from "../ParserOverridingErrorMessageView.jsx";
import { PluginsOauthDocsLinkView } from "../PluginsOauthDocsLinkView.jsx";
import { PluginFunctions } from "../PluginFunctions.jsx";
import { PluginsJsonDocsLinkView } from "../PluginsJsonDocsLinkView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { PluginsEditorSectionItem } from "../../components/Plugins/PluginsEditorSectionItem.jsx";
import { PluginsEditorSectionToggleButton } from "../../components/Plugins/PluginsEditorSectionToggleButton.jsx";
import { CoverImage } from "../../components/common/CoverImage.jsx";
import { HairlineSpan } from "../../components/common/HairlineSpan.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function PluginsEditorModeTab({
  isSystemPlugin,
  plugin,
  G: G10,
  q: value,
  V: V10,
  loading,
  readOnly,
  U: U10,
  ex: ex2,
  ep: ep2,
  eh: eh2,
  eg: eg2,
  ef: ef2,
  ej: ej2,
  eb: eb2,
  links,
  ev: ev2,
  D: D10,
  ey: ey2,
  eN: eN2,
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
  ez: ez2,
  eM: eM2,
  eD: eD2,
  eA: eA2,
  Q: Q10,
  X: X10,
  eE: eE2,
  eL: eL2,
  eI: eI2,
  error,
  setError,
  extraHTTPActionVariables,
}) {
  return (
    <Stack space="6">
      {isSystemPlugin ? (
        <div className={WARNING_NOTICE_CLASS}>
          <Trans id="aLYsEA" />
        </div>
      ) : null}
      {plugin.system ? null : (
        <TabBar
          data-element-id="plugins-editor-mode-tab"
          tabList={G10}
          selectedTab={G10.find((item) => item.id === value)}
          setSelectedTab={(value2) => V10(value2.id)}
          disabled={loading}
        />
      )}
      {value === "manually" ? (
        <Stack space="4">
          <Stack antialiased layout="column" gap="1">
            <Text
              as="p"
              px="2"
              scale="sm"
              weight="semibold"
              className="text-slate-500"
            >
              <Trans id="a-arkZ" />
            </Text>
            <PluginsEditorSectionItem
              data-element-key="name-description"
              open={true}
            >
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="vDh3Tu" />
                </span>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <Stack space="2">
                  <Stack layout="wrap" className="items-baseline" gapX="2">
                    <label htmlFor="plugin-name" className={FIELD_LABEL_CLASS}>
                      <Trans id="OQiR6L" />
                      {" *"}
                    </label>
                    <span className={MUTED_TEXT_CLASS}>
                      (<Trans id="Cq1WP6" />)
                    </span>
                  </Stack>
                  <StyledTextInput
                    data-element-id="plugins-editor-name-input"
                    id="plugin-name"
                    disabled={loading || readOnly}
                    placeholder={U10({
                      id: "LnnVIT",
                    })}
                    autoComplete="off"
                    value={ex2}
                    onChange={(event) => ep2(event.target.value)}
                  />
                </Stack>
                <Stack layout="row" align="start" gap="4">
                  <div className="w-[72px] h-[72px] shrink-0 rounded-xl bg-slate-100 dark:bg-white/10 overflow-hidden flex items-center justify-center text-slate-400">
                    {eh2 ? (
                      <CoverImage
                        src={eh2}
                        alt={U10({
                          id: "yWuxBW",
                        })}
                      />
                    ) : (
                      <PluginIcon size="medium" />
                    )}
                  </div>
                  <Stack minZero grow space="2">
                    <Stack layout="wrap" className="items-baseline" gapX="2">
                      <label
                        htmlFor="plugin-icon-url"
                        className={FIELD_LABEL_CLASS}
                      >
                        <Trans id="bd1Kuw" />
                      </label>
                      <span className={MUTED_TEXT_CLASS}>
                        <Trans id="aBx50I" />
                      </span>
                    </Stack>
                    <Stack
                      layout="column"
                      responsiveRow
                      className="sm:items-center"
                      gap="2"
                    >
                      <StyledTextInput
                        data-element-id="plugins-editor-icon-url-input"
                        id="plugin-icon-url"
                        disabled={loading || readOnly}
                        placeholder={U10({
                          id: "0X8rUE",
                        })}
                        autoComplete="off"
                        value={eh2}
                        onChange={(event) => eg2(event.target.value)}
                      />
                      <ImageUploader
                        onUploaded={eg2}
                        disabled={loading || readOnly}
                      />
                    </Stack>
                  </Stack>
                </Stack>
                <Stack space="2">
                  <div>
                    <Stack layout="wrap" className="items-baseline" gapX="2">
                      <label
                        htmlFor="plugin-overview"
                        className={FIELD_LABEL_CLASS}
                      >
                        <Trans id="6_dCYd" />
                      </label>
                      <span className={MUTED_TEXT_CLASS}>
                        <Trans id="qz2cv8" />
                      </span>
                    </Stack>
                    <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                      <Trans id="i5udnt" />
                    </Stack>
                  </div>
                  <StyledTextarea
                    data-element-id="plugins-editor-overview-textarea"
                    id="plugin-overview"
                    disabled={loading || readOnly}
                    placeholder={U10({
                      id: "F1uW_d",
                    })}
                    autoComplete="off"
                    value={ef2}
                    onChange={(event) => ej2(event.target.value)}
                    rows={5}
                  />
                </Stack>
              </Stack>
            </PluginsEditorSectionItem>
          </Stack>
          <HairlineSpan />
          <Stack antialiased layout="column" gap="1">
            <Text
              as="p"
              px="2"
              scale="sm"
              weight="semibold"
              className="text-slate-500"
            >
              <Trans id="tEYN0-" />
            </Text>
            <PluginsEditorSectionItem data-element-key="user-settings">
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="lcDO4m" />
                </span>
                <ThemedBadge
                  theme="default-light"
                  className="ms-1 dark:bg-white/10 dark:text-white"
                >
                  {tryParseJson(eb2)?.length ? (
                    <Trans
                      id="OgxyfT"
                      values={{
                        0: tryParseJson(eb2).length,
                      }}
                    />
                  ) : (
                    U10({
                      id: "EdQY6l",
                    })
                  )}
                </ThemedBadge>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <div className={MUTED_TEXT_CLASS}>
                  <Trans
                    id="ikLQLQ"
                    components={{
                      0: (
                        <a
                          data-element-id="plugins-editor-user-settings-docs-link"
                          className={INLINE_LINK_CLASS}
                          href={links?.pluginsDocs || "/plugins-docs"}
                          target="_blank"
                          rel="noreferrer"
                        />
                      ),
                    }}
                  />
                </div>
                <div>
                  <button
                    data-element-id="plugins-editor-fill-example-settings-button"
                    type="button"
                    onClick={() => {
                      (!eb2?.trim() ||
                        window.confirm(
                          U10({
                            id: "QhTPx2",
                          }),
                        )) &&
                        ev2(JSON.stringify(EXAMPLE_USER_SETTINGS, null, 2));
                    }}
                    className={joinClassNames(
                      LINK_BUTTON_CLASS,
                      "ms-auto flex items-end mb-2",
                    )}
                    disabled={loading || readOnly}
                  >
                    <Trans id="GSpCHF" />
                  </button>
                  <StyledTextarea
                    data-element-id="plugins-editor-user-settings-textarea"
                    id="plugin-user-settings"
                    disabled={loading || readOnly}
                    placeholder={U10({
                      id: "Yj2_Tk",
                    })}
                    autoComplete="off"
                    rows={5}
                    value={eb2}
                    onChange={(event) => ev2(event.target.value)}
                  />
                  <ParserOverridingErrorMessageView
                    value={eb2}
                    parser={(json) => validateUserSettings(JSON.parse(json))}
                  />
                </div>
              </Stack>
            </PluginsEditorSectionItem>
            <PluginsEditorSectionItem data-element-key="authentication">
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="P8fBlG" />
                </span>
                <ThemedBadge
                  theme="default-light"
                  className="ms-1 dark:bg-white/10 dark:text-white"
                >
                  {D10.find((item) => item.value === ey2)?.label ||
                    U10({
                      id: "EdQY6l",
                    })}
                </ThemedBadge>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <PrefixedSelect
                  data-element-id="plugins-editor-auth-type-select"
                  value={ey2}
                  onChange={(event) => eN2(event.target.value)}
                  disabled={loading || readOnly}
                  options={D10}
                />
                {ey2 === "AUTH_TYPE_NONE" ? null : (
                  <div className="ms-1.5 border-s border-slate-200 ps-4 dark:border-white/10">
                    {ey2 === "AUTH_TYPE_OAUTH" ? (
                      <Stack space="2">
                        <Stack
                          mt="1"
                          className={joinClassNames(MUTED_TEXT_CLASS)}
                        >
                          <Trans id="p_gs19" />
                        </Stack>
                        <PluginsOauthDocsLinkView
                          links={links}
                          oauthConfig={oauthConfig}
                          onUpdated={(event, sharedOAuthConnectionID2) => {
                            setOauthConfig(event);
                            setSharedOAuthConnectionID(
                              sharedOAuthConnectionID2,
                            );
                          }}
                          sharedOAuthConnectionID={sharedOAuthConnectionID}
                          sharedOAuthConnections={sharedOAuthConnections}
                          isAdmin={isAdmin}
                        />
                      </Stack>
                    ) : ey2 === "AUTH_TYPE_API_KEY" ? (
                      <Stack
                        space="2"
                        className={joinClassNames(WARNING_NOTICE_CLASS)}
                      >
                        <Stack weight="semibold">
                          <Trans id="CcJuiO" />
                        </Stack>
                        <div>
                          <Trans
                            id="ELgLcF"
                            components={{
                              0: <b />,
                              1: <b />,
                              2: (
                                <a
                                  data-element-id="plugins-editor-api-key-docs-link"
                                  className={INLINE_LINK_CLASS}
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
                                components={{
                                  0: (
                                    <a
                                      data-element-id="plugins-editor-teams-link"
                                      href="https://custom.typingmind.com/?utm_source=plugin_oauth"
                                      className={INLINE_LINK_CLASS}
                                      target="_blank"
                                      rel="noreferrer"
                                    />
                                  ),
                                  1: (
                                    <a
                                      data-element-id="plugins-editor-oauth-docs-link"
                                      className={INLINE_LINK_CLASS}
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
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="9cDpsw" />
                </span>
                <ThemedBadge
                  theme="default-light"
                  className="ms-1 dark:bg-white/10 dark:text-white"
                >
                  {permissions.length ? (
                    <Trans
                      id="dB_Iw4"
                      values={{
                        0: permissions.length,
                      }}
                    />
                  ) : (
                    U10({
                      id: "EdQY6l",
                    })
                  )}
                </ThemedBadge>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <div className={MUTED_TEXT_CLASS}>
                  <Trans id="iYKV2o" />
                </div>
                <PluginsPermissionCheckboxView
                  permissions={permissions}
                  setPermissions={setPermissions}
                  disabled={loading || readOnly}
                />
              </Stack>
            </PluginsEditorSectionItem>
          </Stack>
          <HairlineSpan />
          <Stack antialiased layout="column" gap="1">
            <Text
              as="p"
              px="2"
              scale="sm"
              weight="semibold"
              className="text-slate-500"
            >
              <Trans id="TwnPwd" />
            </Text>
            <PluginsEditorSectionItem data-element-key="context">
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="M73whl" />
                </span>
                <ThemedBadge
                  theme="default-light"
                  className="ms-1 dark:bg-white/10 dark:text-white"
                >
                  {dynamicContextEndpoints.length ? (
                    <Trans
                      id="6ki7F2"
                      values={{
                        0: dynamicContextEndpoints.length,
                      }}
                    />
                  ) : (
                    U10({
                      id: "EdQY6l",
                    })
                  )}
                </ThemedBadge>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <div className={MUTED_TEXT_CLASS}>
                  <Trans id="ChOctX" />
                </div>
                <DynamicContextEndpointEditor
                  showTips={false}
                  defaultSource="static"
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  hasCharacterIDVariable={false}
                  disabled={loading || readOnly}
                  additionalVariables={ez2}
                />
              </Stack>
            </PluginsEditorSectionItem>
            <PluginsEditorSectionItem data-element-key="functions">
              <PluginsEditorSectionToggleButton>
                <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" />
                <span>
                  <Trans id="xbRJgw" />
                </span>
                <ThemedBadge
                  theme="default-light"
                  className="ms-1 dark:bg-white/10 dark:text-white"
                >
                  <Trans
                    id="EXq5NQ"
                    values={{
                      0: eM2.length,
                    }}
                  />
                </ThemedBadge>
              </PluginsEditorSectionToggleButton>
              <Stack className="ps-7 pe-2" pt="2" pb="2" space="4">
                <div className={MUTED_TEXT_CLASS}>
                  <Trans id="2xo_Qy" />
                </div>
                <Stack space="4">
                  {eM2.map((item) => (
                    <PluginFunctions
                      pluginFunction={item}
                      disabled={loading || readOnly}
                      availableVariables={ez2}
                      links={links}
                      runTestHttpAction={eD2}
                      defaultExpanded={item.id === eA2}
                      onChange={(event) => {
                        item.id !== "LEGACY_DEFAULT_FUNCTION" ||
                        Q10.find(
                          (item2) => item2.id === "LEGACY_DEFAULT_FUNCTION",
                        )
                          ? X10((items) =>
                              items.map((item2) =>
                                item2.id === event.id ? event : item2,
                              ),
                            )
                          : X10((items) => [...items, event]);
                      }}
                      onDelete={() => {
                        X10((items) =>
                          items.filter((item2) => item2.id !== item.id),
                        );
                      }}
                      showDeleteButton={eM2.length > 1 && !readOnly}
                      key={item.id}
                    />
                  ))}
                </Stack>
                <Button
                  data-element-id="plugins-editor-add-function-button"
                  type="button"
                  onClick={() => {
                    let newFunction = createNewFunction();
                    eE2(newFunction.id);
                    X10((items) => [...items, newFunction]);
                  }}
                  layout="inlineRow"
                  gap="1.5"
                  className={joinClassNames(LINK_BUTTON_CLASS)}
                  disabled={loading || readOnly}
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>
                    <Trans id="BNsYjM" />
                  </span>
                </Button>
              </Stack>
            </PluginsEditorSectionItem>
          </Stack>
        </Stack>
      ) : value === "json" ? (
        <PluginsJsonDocsLinkView
          value={eL2}
          setValue={eI2}
          error={error}
          setError={setError}
          extraHTTPActionVariables={extraHTTPActionVariables}
          testFunction={eD2}
        />
      ) : (
        <div>
          <Trans id="DuNZOe" />
        </div>
      )}
    </Stack>
  );
}
