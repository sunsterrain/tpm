import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Agents.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SettingsCharacterSpeechSourceSelectView } from "../SettingsCharacterSpeechSourceSelectView.jsx";
export function renderAgentsEditorAssignPluginsCheckbox({
  se,
  D,
  enabled3,
  t3,
  eN,
  setEnabled3,
  ew,
  eC,
  allPlugins,
  t9,
  eQ,
  enabled4,
  speechSettings,
  setEnabled4,
  isOrgAdmin,
  setSpeechSettings,
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
        <Trans id="T7n9gH" />
      </p>
      {se({
        sectionCode: "assigned-tools",
        title: D({
          id: "mNl4Hf",
        }),
        indicator: () => {
          if (enabled3)
            return t3(Object.keys(eN).filter((e) => eN[e]).length || 0);
        },
        children: (
          <ReactJsxRuntime.Fragment>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-plugins-checkbox"
              className="text-gray-200"
              label={D({
                id: "OW-aXt",
              })}
              description={D({
                id: "RmySwq",
              })}
              enabled={enabled3}
              setEnabled={(e) => {
                setEnabled3(e);
                e || ew({});
              }}
            />
            {enabled3 ? (
              <div className="space-y-5 ps-4">
                {eC.length > 0 ? (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wide text-red-500">
                      <Trans id="jqzUyM" />
                      <span className="ms-1 font-medium normal-case tracking-normal">
                        ({eC.length})
                      </span>
                    </div>
                    <div className="space-y-2">
                      {eC.map((e) => (
                        <div
                          className="flex items-center justify-between gap-2"
                          key={e.id}
                        >
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-unavailable-plugin-checkbox"
                            data-element-key={e.id}
                            label={
                              <span>
                                <PluginIcon
                                  plugin={{
                                    id: e.id,
                                    uuid: e.uuid,
                                    title: e.title,
                                    emoji: e.emoji,
                                    iconURL: e.iconURL,
                                  }}
                                />{" "}
                                <span className="line-through">
                                  {e.title || e.id}
                                </span>{" "}
                                <button
                                  data-element-id="agents-editor-unavailable-plugin-remove-button"
                                  data-element-key={e.id}
                                  type="button"
                                  onClick={() => {
                                    ew((t) => {
                                      let s = {
                                        ...t,
                                      };
                                      delete s[e.id];
                                      return s;
                                    });
                                  }}
                                  className="text-sm font-semibold text-red-600 hover:underline"
                                  data-tooltip-id="global"
                                  data-tooltip-content={D({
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
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
                {allPlugins?.length > 0 ? (
                  <ReactJsxRuntime.Fragment>
                    {t9({
                      title: D({
                        id: "7rAV9D",
                      }),
                      plugins: eQ.modelTools,
                    })}
                    {t9({
                      title: D({
                        id: "nA8kxD",
                      }),
                      plugins: eQ.mcp,
                    })}
                    {t9({
                      title: D({
                        id: "PCSkw2",
                      }),
                      plugins: eQ.skills,
                    })}
                    {t9({
                      title: D({
                        id: "ohUJJM",
                      }),
                      plugins: eQ.plugins,
                    })}
                  </ReactJsxRuntime.Fragment>
                ) : 0 === eC.length ? (
                  <div className="text-sm flex flex-wrap items-center justify-center gap-1.5 mx-auto text-center border border-dashed dark:border-zinc-700 p-3 rounded-md text-gray-500">
                    <Trans id="wWk1sO" />
                    <a
                      data-element-id="agents-editor-add-tools-link"
                      target="_blank"
                      href="/admin/plugins"
                      className="text-blue-600 flex hover:underline"
                    >
                      <Trans id="u6B27V" />
                    </a>
                  </div>
                ) : null}
              </div>
            ) : null}
          </ReactJsxRuntime.Fragment>
        ),
      })}
      {se({
        sectionCode: "text-to-speech",
        title: D({
          id: "TTBVi5",
        }),
        indicator: () => {
          if (enabled4)
            return t3(
              speechSettings?.speechSource === "openai-text-to-speech"
                ? D({
                    id: "GAv_8X",
                  })
                : speechSettings?.speechSource === "elevenlabs"
                  ? D({
                      id: "o2is_9",
                    })
                  : speechSettings?.speechSource === "browser"
                    ? D({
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
              label={D({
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
    </div>
  );
}
