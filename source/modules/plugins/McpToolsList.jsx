import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
function McpToolsList({
  tools,
  disabledToolNames = [],
  disabled = false,
  onChange,
}) {
  let [d, c] = React.useState(new Set());
  if (!tools || 0 === tools.length) return null;
  let u = tools.length;
  return (
    <div>
      <h5 className="font-semibold text-slate-900 dark:text-white mb-3">
        <Trans
          id="RcbSmw"
          values={{
            toolsCount: u,
          }}
        />
      </h5>
      <div className="space-y-2">
        {tools.map((e, a) => {
          let u = `${e.name || a}`,
            m = d.has(u),
            p = !disabledToolNames.includes(e.name);
          return (
            <div
              data-element-id="mcp-tools-item"
              data-element-key={e.name}
              className="flex-1 min-w-0 flex items-start gap-2 bg-slate-50 dark:bg-white/5 p-3 rounded-xl overflow-hidden"
              key={e.name || a}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <ConfigurableToggleSwitch
                    data-element-id="mcp-tools-item-toggle"
                    enabled={p}
                    setEnabled={(t) => {
                      var s;
                      let a, r;
                      s = e.name;
                      a = disabledToolNames || [];
                      r = t ? a.filter((e) => e !== s) : [...a, s];
                      return void onChange?.(r);
                    }}
                    locked={disabled}
                    label={
                      <div className="flex items-center gap-2 flex-wrap">
                        <span>{e.annotations?.title || e.name}</span>
                        {e.annotations?.readOnlyHint && (
                          <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-md">
                            <Trans id="6pSHJ5" />
                          </span>
                        )}
                        {e.annotations?.destructiveHint && (
                          <span className="text-xs px-2 py-0.5 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
                            <Trans id="MmvxuN" />
                          </span>
                        )}
                      </div>
                    }
                    labelOrder="last"
                    size="small"
                  />
                </div>
                {e.description && (
                  <div className="mt-1">
                    {e.description.length > 100 && !m ? (
                      <div className="relative">
                        <p
                          className={joinClassNames(
                            "text-xs text-slate-600 dark:text-slate-400 line-clamp-2 break-words whitespace-normal",
                          )}
                        >
                          {e.description}
                        </p>
                        <button
                          data-element-id="mcp-tools-item-show-more-button"
                          onClick={() => {
                            c((e) => {
                              let t = new Set(e);
                              t.add(u);
                              return t;
                            });
                          }}
                          className="absolute end-0 bottom-0 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline bg-gray-50 dark:bg-gray-800 ps-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 [box-shadow:-4px_0_4px_4px_rgba(249,250,251,1)] dark:[box-shadow:-4px_0_4px_4px_rgba(31,41,55,1)]"
                        >
                          <Trans id="fMPkxb" />
                        </button>
                      </div>
                    ) : (
                      <ReactJsxRuntime.Fragment>
                        <p
                          className={joinClassNames(
                            "text-xs text-slate-600 dark:text-slate-400 break-words whitespace-pre-wrap",
                            !m && "line-clamp-2",
                          )}
                        >
                          {e.description}
                        </p>
                        {e.description.length > 100 && m && (
                          <button
                            data-element-id="mcp-tools-item-show-less-button"
                            onClick={() => {
                              c((e) => {
                                let t = new Set(e);
                                t.delete(u);
                                return t;
                              });
                            }}
                            className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline mt-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                          >
                            <Trans id="6lGV3K" />
                          </button>
                        )}
                      </ReactJsxRuntime.Fragment>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export { McpToolsList };
