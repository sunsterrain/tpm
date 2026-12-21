import * as React from "react";
import "../AppProviders.jsx";
import { getAppStorage } from "../Storage.jsx";
import { i18n } from "@lingui/core";
export function AppCrashReloadButtonView() {
  let [e, r] = React.useState(false),
    [a, s] = React.useState(""),
    i = async () => {
      let e = await getAppStorage().entries();
      s(
        JSON.stringify({
          localStorage: window.localStorage,
          indexedDbData: e,
        }),
      );
    },
    n = a.length.toLocaleString(i18n.locale);
  return (
    <div className="my-4 max-w-xl mx-auto">
      <div className="text-center">
        <button
          data-element-id="app-crash-reload-button"
          onClick={() => {
            window.location.reload();
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
        >
          <span>
            {i18n._({
              id: "smuQPD",
            })}
          </span>
        </button>
        <div className="text-sm my-2">
          {i18n._({
            id: "EsvvK6",
          })}
        </div>
      </div>
      <details
        data-element-id="app-crash-recovery-options-panel"
        className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
      >
        <summary
          data-element-id="app-crash-recovery-options-toggle-button"
          className="my-4 text-lg font-semibold cursor-pointer hover:underline"
        >
          {i18n._({
            id: "fkybqT",
          })}
        </summary>
        <div>
          <button
            data-element-id="app-crash-dump-data-button"
            onClick={i}
            className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              {i18n._({
                id: "hrHC9M",
              })}
            </span>
          </button>
          <div className="text-sm my-2">
            {i18n._({
              id: "Yy58V6",
            })}
          </div>
        </div>
        {a ? (
          <div className="text-start">
            <div className="text-sm my-2">
              <span className="font-semibold">
                {i18n._({
                  id: "YGNHT8",
                  values: {
                    dataSize: n,
                  },
                })}
                <br />
                {i18n._({
                  id: "wqGaSi",
                })}
              </span>
            </div>
            <textarea
              data-element-id="app-crash-data-dump-textarea"
              className="w-full h-64 p-2 border border-gray-200 rounded-md"
              value={a}
            />
          </div>
        ) : null}
        <div>
          <button
            data-element-id="app-crash-clear-data-button"
            onClick={() => {
              r(true);
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              {i18n._({
                id: "IMaYoT",
              })}
            </span>
          </button>
          <div className="text-sm my-2 text-red-500">
            {i18n._({
              id: "UNK4YR",
            })}
          </div>
          {e ? (
            <div className="text-sm my-2 text-red-500">
              {i18n._({
                id: "hDPtsF",
              })}
              <div className="my-2">
                <button
                  data-element-id="app-crash-confirm-clear-data-button"
                  onClick={() => {
                    window.localStorage.clear();
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                      "CLEAR_ALL_DATA",
                    );
                    window.location.reload();
                  }}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
                >
                  <span>
                    {i18n._({
                      id: "_InApI",
                    })}
                  </span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </details>
    </div>
  );
}
