import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Agents.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SettingsCharacterSpeechSourceSelectView } from "../SettingsCharacterSpeechSourceSelectView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function AgentsEditorAssignPluginsCheckbox({
  se: se2,
  D: D10,
  enabled3,
  t3: callback,
  eN: eN2,
  setEnabled3,
  ew: ew2,
  eC: eC2,
  allPlugins,
  t9: callback2,
  eQ: eQ2,
  enabled4,
  speechSettings,
  setEnabled4,
  isOrgAdmin,
  setSpeechSettings,
}) {
  return (
    <Stack layout="column" gap="1">
      <Text
        as="p"
        px="2"
        scale="sm"
        className="cursor-default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="T7n9gH" />
      </Text>
      {se2({
        sectionCode: "assigned-tools",
        title: D10({
          id: "mNl4Hf",
        }),
        indicator: () => {
          if (enabled3)
            return callback(
              Object.keys(eN2).filter((item) => eN2[item]).length || 0,
            );
        },
        children: (
          <ReactJsxRuntime.Fragment>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-plugins-checkbox"
              className="text-gray-200"
              label={D10({
                id: "OW-aXt",
              })}
              description={D10({
                id: "RmySwq",
              })}
              enabled={enabled3}
              setEnabled={(enabled32) => {
                setEnabled3(enabled32);
                enabled32 || ew2({});
              }}
            />
            {enabled3 ? (
              <div className="space-y-5 ps-4">
                {eC2.length > 0 ? (
                  <Stack space="2">
                    <div className="text-xs font-semibold uppercase tracking-wide text-red-500">
                      <Trans id="jqzUyM" />
                      <span className="ms-1 font-medium normal-case tracking-normal">
                        ({eC2.length})
                      </span>
                    </div>
                    <Stack space="2">
                      {eC2.map((item) => (
                        <Stack
                          layout="row"
                          align="center"
                          justify="between"
                          gap="2"
                          key={item.id}
                        >
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-unavailable-plugin-checkbox"
                            data-element-key={item.id}
                            label={
                              <span>
                                <PluginIcon
                                  plugin={{
                                    id: item.id,
                                    uuid: item.uuid,
                                    title: item.title,
                                    emoji: item.emoji,
                                    iconURL: item.iconURL,
                                  }}
                                />{" "}
                                <span className="line-through">
                                  {item.title || item.id}
                                </span>{" "}
                                <button
                                  data-element-id="agents-editor-unavailable-plugin-remove-button"
                                  data-element-key={item.id}
                                  type="button"
                                  onClick={() => {
                                    ew2((value) => {
                                      let result = {
                                        ...value,
                                      };
                                      delete result[item.id];
                                      return result;
                                    });
                                  }}
                                  className="text-sm font-semibold text-red-600 hover:underline"
                                  data-tooltip-id="global"
                                  data-tooltip-content={D10({
                                    id: "jGH3eg",
                                  })}
                                >
                                  <Trans id="t_YqKh" />
                                </button>
                              </span>
                            }
                            enabled={true}
                            setEnabled={() => {}}
                            locked={true}
                          />
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                ) : null}
                {allPlugins?.length > 0 ? (
                  <ReactJsxRuntime.Fragment>
                    {callback2({
                      title: D10({
                        id: "7rAV9D",
                      }),
                      plugins: eQ2.modelTools,
                    })}
                    {callback2({
                      title: D10({
                        id: "nA8kxD",
                      }),
                      plugins: eQ2.mcp,
                    })}
                    {callback2({
                      title: D10({
                        id: "PCSkw2",
                      }),
                      plugins: eQ2.skills,
                    })}
                    {callback2({
                      title: D10({
                        id: "ohUJJM",
                      }),
                      plugins: eQ2.plugins,
                    })}
                  </ReactJsxRuntime.Fragment>
                ) : eC2.length === 0 ? (
                  <Stack
                    textSize="sm"
                    layout="wrap"
                    align="center"
                    justify="center"
                    gap="1.5"
                    mx="auto"
                    textAlign="center"
                    bordered
                    className="border-dashed dark:border-zinc-700"
                    padding="3"
                    rounded="md"
                    extraClassName="text-gray-500"
                  >
                    <Trans id="wWk1sO" />
                    <TextLink
                      data-element-id="agents-editor-add-tools-link"
                      target="_blank"
                      href="/admin/plugins"
                      variant="linkPlain"
                      className="flex"
                    >
                      <Trans id="u6B27V" />
                    </TextLink>
                  </Stack>
                ) : null}
              </div>
            ) : null}
          </ReactJsxRuntime.Fragment>
        ),
      })}
      {se2({
        sectionCode: "text-to-speech",
        title: D10({
          id: "TTBVi5",
        }),
        indicator: () => {
          if (enabled4)
            return callback(
              speechSettings?.speechSource === "openai-text-to-speech"
                ? D10({
                    id: "GAv_8X",
                  })
                : speechSettings?.speechSource === "elevenlabs"
                  ? D10({
                      id: "o2is_9",
                    })
                  : speechSettings?.speechSource === "browser"
                    ? D10({
                        id: "NKHjNY",
                      })
                    : null,
            );
        },
        children: (
          <div>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-speech-checkbox"
              className="text-gray-200"
              label={D10({
                id: "-hGIlR",
              })}
              enabled={enabled4}
              setEnabled={setEnabled4}
            />
            {enabled4 ? (
              <SettingsCharacterSpeechSourceSelectView
                isOrgAdmin={isOrgAdmin}
                speechSettings={speechSettings}
                setSpeechSettings={setSpeechSettings}
                showDisabledOption={false}
              />
            ) : null}
          </div>
        ),
      })}
    </Stack>
  );
}
