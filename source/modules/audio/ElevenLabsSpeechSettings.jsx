import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import ElevenLabsVoiceCatalog from "./ElevenLabsVoiceCatalog.jsx";
import * as LodashUniqBy from "lodash/uniqBy";
import * as React from "react";
import { PlusIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "../ChatStorage.jsx";
import { resolveElevenModelID } from "../ChatStorage.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { LocalState } from "../LocalState.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
var ChatStorageSection4 = ChatStorageSection4Import;
let v = {
  id: "fWsBTs",
};
let useElevenStability = LocalState("useElevenStability");
let useElevenClarity = LocalState("useElevenClarity");
let useElevenVoice = LocalState("useElevenVoice");
let useElevenAPIKey = LocalState("useElevenAPIKey");
let useElevenModelID = LocalState("useElevenModelID");
let useElevenCustomVoices = LocalState("useElevenCustomVoices");
function ElevenLabsSpeechSettings({
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  handleChangeSpeechSetting,
  useOrgEndpoint,
}) {
  let { i18n, _: k } = useLingui(),
    [N, O] = React.useState(false),
    [C, S] = React.useState(null),
    [A, E] = React.useState(null),
    [elevenStability, setElevenStability] = useElevenStability(0.75),
    [elevenClarity, setElevenClarity] = useElevenClarity(0.75),
    [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL"),
    [elevenModelID, setElevenModelID] = useElevenModelID(ChatStorageSection4.z),
    B = resolveElevenModelID(speechSettings?.elevenModelID ?? elevenModelID),
    [elevenAPIKey, setElevenAPIKey] = useElevenAPIKey(""),
    [elevenCustomVoices, setElevenCustomVoices] = useElevenCustomVoices([]),
    [G, X] = React.useState(ElevenLabsVoiceCatalog.voices),
    F = useDebouncedValue(elevenAPIKey, 1e3),
    K = useChatRuntimeContext(),
    J = async () => {
      try {
        if (
          !elevenAPIKey &&
          !K.serverHostConfig?.hasElevenLabsAPIKey &&
          !useOrgEndpoint
        )
          return void X(ElevenLabsVoiceCatalog.voices);
        let t = await fetch(
            K.serverHostConfig?.hasElevenLabsAPIKey || useOrgEndpoint
              ? "/api/hosted-users/voice/voices"
              : "https://api.elevenlabs.io/v1/voices",
            {
              headers: {
                "Content-Type": "application/json",
                "xi-api-key": elevenAPIKey,
              },
              method: "GET",
            },
          ),
          r = await t.json();
        if (r?.voices) {
          var e;
          X(r.voices);
          e = r.voices;
          !speechSettings &&
            ([...e, ...elevenCustomVoices]
              .map((e) => e.voice_id)
              .includes(elevenVoice) ||
              setElevenCustomVoices((e) => [
                ...e,
                {
                  id: uuidv4(),
                  name: "",
                  voice_id: elevenVoice,
                },
              ]));
        } else X(ElevenLabsVoiceCatalog.voices);
      } catch (error) {
        X(ElevenLabsVoiceCatalog.voices);
        console.error(error);
      }
    };
  React.useEffect(() => {
    J();
  }, [F]);
  let U = async () => {
    O(true);
    E(false);
    S("");
    try {
      let e = await fetch("https://api.elevenlabs.io/v1/voices", {
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": elevenAPIKey,
        },
        method: "GET",
      });
      if (e.status >= 400) {
        let t = await e.json();
        S((t.detail && t.detail.message) || i18n._(v));
        O(false);
        return;
      }
      if (!e.ok) {
        S(i18n._(v));
        O(false);
        return;
      }
      E(true);
    } catch (error) {
      S(i18n._(v));
      console.error(error);
    }
    O(false);
  };
  return (
    <div className="space-y-4">
      {elevenAPIKey ||
      K.serverHostConfig?.hasElevenLabsAPIKey ||
      speechSettings ? null : (
        <div className="text-xs text-red-500">
          <Trans id="jF__iB" />
        </div>
      )}
      {!K.serverHostConfig?.hasElevenLabsAPIKey && !speechSettings && (
        <div className="space-y-1">
          <label className="font-semibold shrink-0">
            <span className={elevenAPIKey ? "" : "text-red-500"}>
              <Trans id="gJaAE1" />
            </span>
            : (
            <a
              data-element-id="settings-elevenlabs-register-link"
              href="https://beta.elevenlabs.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              <Trans id="JhXfkQ" />
            </a>
            )
          </label>
          <div className="flex items-center justify-center gap-2">
            <input
              data-element-id="settings-elevenlabs-api-key-input"
              type="password"
              disabled={N}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
              autoComplete="off"
              value={elevenAPIKey}
              onChange={(e) => setElevenAPIKey(e.target.value)}
            />
            <button
              data-element-id="settings-elevenlabs-check-key-button"
              onClick={() => U()}
              type="submit"
              disabled={N}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 flex-shrink-0"
            >
              <span>
                <Trans id="hlKjs_" />
              </span>
            </button>
          </div>
          {C ? <div className="text-red-500 text-sm">{C}</div> : null}
          {A ? (
            <div className="text-green-500 text-sm">
              <Trans id="eDPfNj" />
            </div>
          ) : null}
          <div className="text-xs text-gray-500 my-4">
            <Trans id="UIpYys" />
          </div>
        </div>
      )}
      <div className=" flex items-center justify-center gap-2">
        <label className="font-semibold shrink-0">
          <Trans id="cKuv8v" />
        </label>
        <select
          data-element-id="settings-elevenlabs-voice-select"
          id="model"
          className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
          value={speechSettings?.elevenVoice ?? elevenVoice}
          onChange={(e) =>
            handleChangeSpeechSetting
              ? handleChangeSpeechSetting({
                  elevenVoice: e.target.value,
                })
              : setElevenVoice(e.target.value)
          }
        >
          {(0, LodashUniqBy.default)(
            [
              ...elevenCustomVoices,
              ...G,
              {
                voice_id: elevenVoice,
              },
            ],
            "voice_id",
          )
            .filter((e) => e.voice_id)
            .map(({ voice_id, name }) => (
              <option value={voice_id} key={voice_id}>
                {name ||
                  k({
                    id: "e6ecnA",
                    values: {
                      voiceID: voice_id,
                    },
                  })}
              </option>
            ))}
        </select>
        {showAdvanced ? (
          <button
            data-element-id="settings-elevenlabs-hide-advanced-button"
            className="text-blue-500 flex-shrink-0"
            onClick={() => setShowAdvanced(false)}
          >
            <Trans id="A-GCyx" />
          </button>
        ) : (
          <button
            data-element-id="settings-elevenlabs-show-advanced-button"
            className="text-blue-500 flex-shrink-0"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" />
          </button>
        )}
      </div>
      {showAdvanced ? (
        <ReactJsxRuntime.Fragment>
          {!speechSettings && (
            <div className="space-y-1">
              <label className="font-semibold shrink-0">
                <Trans id="_xJLUo" />
              </label>
              {elevenCustomVoices.map((e, n) => (
                <div
                  data-element-id="settings-elevenlabs-custom-voice-item"
                  data-element-key={e.id}
                  className="flex items-center justify-center gap-2"
                  key={e.id}
                >
                  <input
                    data-element-id="settings-elevenlabs-custom-voice-name-input"
                    data-element-key={e.id}
                    type="text"
                    placeholder={k({
                      id: "6YtxFj",
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500"
                    autoComplete="off"
                    disabled={N}
                    value={e.name}
                    onChange={(e) => {
                      let t = [...elevenCustomVoices];
                      t[n].name = e.target.value;
                      setElevenCustomVoices(t);
                    }}
                  />
                  <input
                    dir="ltr"
                    data-element-id="settings-elevenlabs-custom-voice-id-input"
                    data-element-key={e.id}
                    type="text"
                    placeholder={k({
                      id: "3BQnyB",
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
                    autoComplete="off"
                    disabled={N}
                    value={e.voice_id}
                    onChange={(e) => {
                      let t = [...elevenCustomVoices];
                      t[n].voice_id = e.target.value;
                      setElevenCustomVoices(t);
                    }}
                  />
                  <ConfirmationButton
                    data-element-id="settings-elevenlabs-custom-voice-remove-button"
                    className="text-red-500 font-semibold min-w-[55px]"
                    onConfirmed={() => {
                      let e = [...elevenCustomVoices];
                      e.splice(n, 1);
                      setElevenCustomVoices(e);
                      elevenVoice === elevenCustomVoices[n].voice_id &&
                        setElevenVoice(G[0]?.voice_id);
                    }}
                  >
                    <Trans id="t_YqKh" />
                  </ConfirmationButton>
                </div>
              ))}
              <div className="flex items-center justify-start gap-2 mt-2">
                <button
                  data-element-id="settings-elevenlabs-add-custom-voice-button"
                  onClick={() => {
                    setElevenCustomVoices((e) => [
                      ...e,
                      {
                        id: uuidv4(),
                        name: "",
                        voice_id: "",
                      },
                    ]);
                  }}
                  className="flex items-center justify-start gap-2 text-blue-500 font-semibold hover:underline"
                >
                  <PlusIcon className="w-4 h-4" />{" "}
                  <span>
                    <Trans id="JRnw1i" />
                  </span>
                </button>
              </div>
            </div>
          )}
          <div className="space-y-1">
            <label className="font-semibold shrink-0">
              <Trans id="hDkkvu" />
            </label>
            <select
              data-element-id="settings-elevenlabs-model-select"
              id="model"
              className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              value={B}
              onChange={(e) =>
                handleChangeSpeechSetting
                  ? handleChangeSpeechSetting({
                      elevenModelID: e.target.value,
                    })
                  : setElevenModelID(e.target.value)
              }
            >
              <option value="eleven_multilingual_v2">
                Eleven Multilingual v2
              </option>
              <option value="eleven_turbo_v2">Eleven Turbo v2</option>
              <option value="eleven_turbo_v2_5">Eleven Turbo v2.5</option>
              <option value="eleven_flash_v2">Eleven Flash v2</option>
              <option value="eleven_flash_v2_5">Eleven Flash v2.5</option>
              <option value="eleven_v3">Eleven v3</option>
              <option value="eleven_v4">Eleven v4</option>
            </select>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-semibold shrink-0">
                <Trans id="_sL-_p" />
              </label>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {speechSettings?.elevenStability ?? elevenStability}
              </span>
            </div>
            <div className="w-full">
              <input
                data-element-id="settings-elevenlabs-stability-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                min={0}
                max={1}
                step={0.05}
                value={speechSettings?.elevenStability ?? elevenStability}
                onChange={(e) =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        elevenStability: e.target.value,
                      })
                    : setElevenStability(e.target.value)
                }
              />
              <div className="text-gray-500 text-xs flex items-center justify-between">
                <div>
                  <Trans id="SjsPQu" />
                </div>
                <div>
                  <Trans id="3xm05L" />
                </div>
              </div>
            </div>
            <div className="text-gray-500 text-xs">
              <Trans id="6sxUIo" />
            </div>
            {"eleven_v3" === B &&
              ![0, 0.5, 1].includes(
                parseFloat(speechSettings?.elevenStability ?? elevenStability),
              ) && (
                <div className="text-xs text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-2 mt-2">
                  <Trans id="dgxHR7" />
                </div>
              )}
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-semibold shrink-0">
                <Trans id="Og2jRc" />
              </label>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {speechSettings?.elevenClarity ?? elevenClarity}
              </span>
            </div>
            <div className="w-full">
              <input
                data-element-id="settings-elevenlabs-clarity-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                min={0}
                max={1}
                step={0.05}
                value={speechSettings?.elevenClarity ?? elevenClarity}
                onChange={(e) =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        elevenClarity: e.target.value,
                      })
                    : setElevenClarity(e.target.value)
                }
              />
              <div className="text-gray-500 text-xs flex items-center justify-between">
                <div>
                  <Trans id="nTWWCZ" />
                </div>
                <div>
                  <Trans id="yx_fMc" />
                </div>
              </div>
            </div>
            <div className="text-gray-500 text-xs">
              <Trans id="1RkbIp" />
            </div>
          </div>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </div>
  );
}
export { ElevenLabsSpeechSettings };
