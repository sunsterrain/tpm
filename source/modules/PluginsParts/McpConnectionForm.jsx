import { ThemedButton } from "../ui/ThemedButton.jsx";
import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Plugins.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function McpConnectionForm({
  onClose,
  onSubmit,
  connection,
  callbackURL,
}) {
  let { _: r } = useLingui(),
    o = !!connection,
    [c, u] = React.useState(""),
    [m, x] = React.useState(""),
    [p, h] = React.useState(""),
    [g, f] = React.useState(""),
    [j, b] = React.useState(false),
    [enabled, setEnabled] = React.useState(false),
    [enabled2, setEnabled2] = React.useState(false),
    [N, _] = React.useState([
      {
        id: uuidv4(),
        key: "",
        value: "",
      },
    ]),
    [O, C] = React.useState(""),
    [S, P] = React.useState(""),
    [locked, setLocked] = React.useState(false),
    [E, L] = React.useState("");
  React.useEffect(() => {
    if (connection) {
      u(connection.url || "");
      x(connection.name || "");
      h(connection.description || "");
      f(connection.iconURL || "");
      let e = Object.entries(connection.userHeaders || {});
      if (e.length > 0) {
        _(
          e.map(([e, t]) => ({
            id: e,
            key: e,
            value: t,
          })),
        );
        setEnabled(true);
        b(true);
      } else
        _([
          {
            id: uuidv4(),
            key: "",
            value: "",
          },
        ]);
      let t = connection.userOauthClient || {};
      if (t.clientID || t.clientSecret) {
        C(t.clientID || "");
        P(t.clientSecret || "");
        setEnabled2(true);
        b(true);
      }
    }
  }, [connection]);
  let U = (e, t, s) => {
      let a = [...N];
      a[e][t] = s;
      _(a);
    },
    D = async (e) => {
      let t;
      e.preventDefault();
      L("");
      if (!c.trim())
        return void L(
          r({
            id: "HtrFfw",
          }),
        );
      try {
        new URL(c);
      } catch (error) {
        L(
          r({
            id: "dQP_IT",
          }),
        );
        return;
      }
      let s =
          enabled2 && (O.trim() || S.trim())
            ? {
                clientID: O.trim() || void 0,
                clientSecret: S.trim() || void 0,
              }
            : void 0,
        i = {
          url: c.trim(),
          userHeaders:
            ((t = {}),
            N.forEach((e) => {
              e.key.trim() && (t[e.key.trim()] = e.value.trim());
            }),
            t),
          userOauthClient: s,
          name: m.trim() || c.trim() || void 0,
          description: p.trim() || void 0,
          iconURL: g || void 0,
        };
      o && connection?.id && (i.id = connection.id);
      if (onSubmit) {
        setLocked(true);
        try {
          await onSubmit(i);
        } catch (error) {
          L(
            error.message ||
              r({
                id: "ub2JFW",
              }),
          );
        } finally {
          setLocked(false);
        }
      }
    };
  return (
    <div className="space-y-4 w-full max-w-xl mx-auto">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
        {o
          ? r({
              id: "d_pX-f",
            })
          : r({
              id: "V57Qz9",
            })}
      </h3>
      {E ? (
        <p className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded text-sm">
          {E}
        </p>
      ) : null}
      <form
        data-element-id="mcp-new-connection-form"
        onSubmit={D}
        className="space-y-4"
      >
        <div className="flex flex-row gap-2 items-center">
          <div className="flex items-center gap-4">
            {g ? (
              <img
                src={g}
                alt={r({
                  id: "pt2SOV",
                })}
                className="w-14 h-14 rounded-lg object-cover border border-slate-900/20 dark:border-white/20"
              />
            ) : (
              <div className="p-4 text-sm text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 rounded-lg border-dashed">
                <Trans id="wwu18a" />
              </div>
            )}
            <ImageUploader
              onUploaded={(e) => f(e)}
              onLoadingStateChanged={(e) => {}}
            />
            {g && (
              <button
                data-element-id="mcp-new-icon-remove-button"
                type="button"
                onClick={() => f("")}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 focus:outline-none"
                disabled={locked}
              >
                <Trans id="t_YqKh" />
              </button>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="mcp-url" className="block text-sm font-medium mb-1">
            <Trans id="9rG25a" />
            {" *"}
          </label>
          <input
            data-element-id="mcp-new-url-input"
            dir="ltr"
            id="mcp-url"
            type="url"
            value={c}
            onChange={(e) => u(e.target.value)}
            placeholder="https://example.com/mcp"
            className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
            required={true}
            disabled={locked}
          />
        </div>
        <div>
          <label htmlFor="mcp-name" className="block text-sm font-medium mb-1">
            <Trans id="JEoqaL" />
          </label>
          <input
            data-element-id="mcp-new-name-input"
            id="mcp-name"
            type="text"
            value={m}
            onChange={(e) => x(e.target.value)}
            placeholder={r({
              id: "JEoqaL",
            })}
            className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
            disabled={locked}
          />
        </div>
        <div>
          <label
            htmlFor="mcp-description"
            className="block text-sm font-medium mb-1"
          >
            <Trans id="m1x-M6" />
          </label>
          <textarea
            data-element-id="mcp-new-description-textarea"
            id="mcp-description"
            value={p}
            onChange={(e) => h(e.target.value)}
            onKeyDown={(e) => {
              if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                let t = e.target.closest("form");
                t && t.requestSubmit();
              }
            }}
            placeholder={r({
              id: "wDLneH",
            })}
            rows={4}
            className="resize-y disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
            disabled={locked}
          />
        </div>
        <div>
          <button
            data-element-id="mcp-new-advanced-toggle-button"
            type="button"
            onClick={() => b(!j)}
            className="flex items-center gap-2 text-sm focus:outline-none"
          >
            {j ? (
              <ChevronDownIcon className="w-3 h-3" />
            ) : (
              <ChevronRightIcon className="w-3 h-3" />
            )}
            <span>
              <Trans id="x4BdSX" />
            </span>
          </button>
          {j && (
            <div className="mt-3 space-y-6 ps-7">
              <div className="space-y-3">
                <ConfigurableToggleSwitch
                  data-element-id="mcp-new-headers-toggle"
                  enabled={enabled}
                  setEnabled={setEnabled}
                  label={r({
                    id: "rH18EA",
                  })}
                  description={r({
                    id: "OxTGZu",
                  })}
                  locked={locked}
                  labelOrder="last"
                />
                {enabled && (
                  <div className="space-y-2">
                    {N.map((e, a) => (
                      <div
                        data-element-id="mcp-new-header-item"
                        data-element-key={e.id}
                        className="flex flex-col sm:flex-row gap-2 sm:items-center"
                        key={e.id}
                      >
                        <input
                          data-element-id="mcp-new-header-name-input"
                          type="text"
                          value={e.key}
                          onChange={(e) => U(a, "key", e.target.value)}
                          placeholder={r({
                            id: "HUk3sK",
                          })}
                          className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                          disabled={locked}
                        />
                        <SecretInput
                          data-element-id="mcp-new-header-value-input"
                          type="text"
                          value={e.value}
                          onChange={(e) => U(a, "value", e)}
                          placeholder={r({
                            id: "odaos8",
                          })}
                          className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                          disabled={locked}
                        />
                        {N.length > 1 && (
                          <button
                            data-element-id="mcp-new-header-remove-button"
                            type="button"
                            onClick={() => {
                              _(N.filter((e, t) => t !== a));
                            }}
                            className="self-start sm:self-auto px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 focus:outline-none"
                            disabled={locked}
                          >
                            <Trans id="t_YqKh" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      data-element-id="mcp-new-header-add-button"
                      type="button"
                      onClick={() => {
                        _([
                          ...N,
                          {
                            id: uuidv4(),
                            key: "",
                            value: "",
                          },
                        ]);
                      }}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 focus:outline-none"
                      disabled={locked}
                    >
                      <Trans id="zB4Ej1" />
                    </button>
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <ConfigurableToggleSwitch
                  data-element-id="mcp-new-oauth-toggle"
                  enabled={enabled2}
                  setEnabled={setEnabled2}
                  label={r({
                    id: "UBjp3P",
                  })}
                  description={r({
                    id: "kSDYjO",
                  })}
                  locked={locked}
                  labelOrder="last"
                />
                {enabled2 && (
                  <div className="space-y-3">
                    {callbackURL ? (
                      <ReactJsxRuntime.Fragment>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          <Trans id="QXR8CD" />
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs bg-gray-100 dark:bg-gray-700 dark:text-gray-200 px-3 py-2 rounded-md break-all flex-1">
                            {callbackURL}
                          </span>
                          <CopyContentButton content={callbackURL} />
                        </div>
                      </ReactJsxRuntime.Fragment>
                    ) : null}
                    <div>
                      <label
                        htmlFor="oauth-client-id"
                        className="block text-sm font-medium mb-1"
                      >
                        <Trans id="FHJMtd" />
                      </label>
                      <input
                        data-element-id="mcp-new-oauth-client-id-input"
                        id="oauth-client-id"
                        type="text"
                        value={O}
                        onChange={(e) => C(e.target.value)}
                        placeholder={r({
                          id: "b9Y4up",
                        })}
                        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                        disabled={locked}
                        data-1p-ignore={true}
                        data-lpignore="true"
                        autoComplete="new-password"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="oauth-client-secret"
                        className="block text-sm font-medium mb-1"
                      >
                        <Trans id="EAEmSC" />
                      </label>
                      <SecretInput
                        data-element-id="mcp-new-oauth-client-secret-input"
                        id="oauth-client-secret"
                        value={S}
                        onChange={P}
                        placeholder={r({
                          id: "Bdj4LI",
                        })}
                        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                        disabled={locked}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <ThemedButton
            data-element-id="mcp-new-cancel-button"
            type="button"
            onClick={onClose}
            disabled={locked}
            theme="transparent"
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
          <ThemedButton
            data-element-id="mcp-new-submit-button"
            type="submit"
            disabled={locked}
            theme="blue"
          >
            {locked ? (
              o ? (
                <Trans id="RXbEvi" />
              ) : (
                <Trans id="HM56Bx" />
              )
            ) : o ? (
              <Trans id="O42pv9" />
            ) : (
              <Trans id="O7sXbf" />
            )}
          </ThemedButton>
        </div>
      </form>
    </div>
  );
}
