import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ChevronUpIcon } from "../icons/ChevronUpIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { handleI18nText } from "../ProviderSettings.jsx";
import { splitProviderSettings, maskSecret } from "../ProviderCatalog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
export function ProviderFormField({
  provider,
  settings,
  draftSettings = {},
  onSettingFieldChange,
  disabled = false,
  showCancelEditButton = true,
  autoFocus = false,
}) {
  let { i18n } = useLingui(),
    [o, d] = React.useState(false),
    c = React.useRef(null),
    { optionalSettings, requiredSettings } = React.useMemo(
      () => splitProviderSettings(provider),
      [provider],
    ),
    x = optionalSettings.length,
    p = ({ field, value }) => {
      onSettingFieldChange?.(field, value);
    };
  React.useEffect(() => {
    if (autoFocus && c.current) {
      c.current.focus();
      c.current.select?.();
    }
  }, [autoFocus]);
  let b = ({ setting, required = false, autoFocus: d, showGuideURL }) => {
    let m = settings?.[setting.name] || "",
      x = draftSettings?.hasOwnProperty(setting.name),
      b = "password" === setting.type,
      j = draftSettings?.[setting.name],
      v = x ? (void 0 !== j ? j : "") : m,
      w = m && !x,
      y = b ? maskSecret(m) : m,
      k = m && !x;
    if ("boolean" === setting.type) {
      let s = settings?.[setting.name],
        a = x ? !!j : !!("boolean" == typeof s ? s : setting.defaultValue);
      return (
        <div
          data-element-id="provider-settings-form-field-item"
          data-element-key={setting.name}
          className="flex items-center gap-3 py-2"
          key={setting.name}
        >
          <div className="flex flex-col flex-1">
            <label
              htmlFor={provider.id + setting.name}
              className="antialiased text-sm font-semibold text-slate-900 leading-5 dark:text-white"
            >
              {handleI18nText({
                i18n,
                text: setting.label,
              })}
              {required ? <span className="text-red-500 ms-1">*</span> : null}
            </label>
            {setting.description ? (
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-5 text-balance">
                {handleI18nText({
                  i18n,
                  text: setting.description,
                })}
              </p>
            ) : null}
          </div>
          <ConfigurableToggleSwitch
            data-element-id="provider-settings-form-field-toggle"
            ariaLabel={setting.label}
            locked={disabled}
            enabled={a}
            setEnabled={(e) =>
              p({
                field: setting.name,
                value: e,
              })
            }
          />
        </div>
      );
    }
    return (
      <div
        data-element-id="provider-settings-form-field-item"
        data-element-key={setting.name}
        className="flex flex-col"
        key={setting.name}
      >
        <label
          htmlFor={provider.id + setting.name}
          className="flex items-center gap-2 antialiased text-sm font-semibold text-slate-900 leading-5 dark:text-white"
        >
          <span>
            {handleI18nText({
              i18n,
              text: setting.label,
            })}
            {required ? <span className="text-red-500 ms-1">*</span> : null}
          </span>
          {provider.guideURL && showGuideURL ? (
            <a
              data-element-id="provider-settings-form-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-slate-400 transition-colors hover:text-blue-500 dark:text-slate-500 dark:hover:text-blue-400"
              data-tooltip-id="global"
              data-tooltip-content={CoreI18n._({
                id: "R70oN4",
              })}
              aria-label={CoreI18n._({
                id: "R70oN4",
              })}
            >
              <ExternalLinkIcon width={14} height={14} />
            </a>
          ) : null}
        </label>
        {setting.description ? (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-5">
            {handleI18nText({
              i18n,
              text: setting.description,
            })}
          </p>
        ) : null}
        {w ? (
          <div className="mt-2 rounded-xl h-11 w-full overflow-hidden text-start cursor-text bg-slate-200/60 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow border-none focus:ring-inset py-2 border border-gray-300  sm:text-sm dark:border-gray-500 dark:bg-zinc-700  flex items-center gap-2 min-w-0">
            <span dir="ltr" className="truncate">
              {y}
            </span>
            {k ? (
              <button
                data-element-id="provider-settings-form-change-button"
                type="button"
                disabled={disabled}
                onClick={() =>
                  (({ field, isPassword }) => {
                    onSettingFieldChange?.(
                      field,
                      isPassword ? "" : settings?.[field] || "",
                    );
                  })({
                    field: setting.name,
                    isPassword: b,
                  })
                }
                className={joinClassNames(
                  "ms-auto text-blue-500 whitespace-nowrap disabled:opacity-50",
                  disabled ? "" : "hover:underline",
                )}
              >
                <Trans id="o-XJ9D" />
              </button>
            ) : null}
          </div>
        ) : (
          <div className="mt-2 flex gap-2">
            <input
              dir="ltr"
              data-element-id="provider-settings-form-field-input"
              id={provider.id + setting.name}
              ref={d ? c : null}
              className="px-4 h-11 grow w-full text-sm bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 "
              value={v}
              onChange={(e) =>
                p({
                  field: setting.name,
                  value: e.target.value,
                })
              }
              type="text"
              autoComplete="off"
              placeholder={setting.placeholder || ""}
              disabled={disabled}
              autoFocus={x || d}
            />
            {showCancelEditButton && x ? (
              <ThemedButton
                data-element-id="provider-settings-form-cancel-edit-button"
                type="button"
                disabled={disabled}
                onClick={() =>
                  (({ field }) => {
                    onSettingFieldChange?.(field, null);
                  })({
                    field: setting.name,
                  })
                }
                theme="slate"
                className="h-11"
              >
                <Trans id="dEgA5A" />
              </ThemedButton>
            ) : null}
          </div>
        )}
      </div>
    );
  };
  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {requiredSettings.map((e, t) =>
          b({
            setting: e,
            required: true,
            autoFocus: 0 === t && autoFocus,
            showGuideURL: 0 === t,
          }),
        )}
      </div>
      {optionalSettings.length > 0 ? (
        <div className="space-y-2">
          <button
            data-element-id="provider-settings-form-optional-fields-button"
            type="button"
            onClick={() => d((e) => !e)}
            disabled={disabled}
            className={joinClassNames(
              "flex items-center gap-2 transition-colors antialiased text-blue-600 dark:text-blue-500 font-semibold text-xs disabled:opacity-50",
              disabled ? "" : "hover:underline",
            )}
          >
            <span>
              {o ? (
                <Trans id="6lGV3K" />
              ) : (
                <Trans
                  id="DdOZKu"
                  values={{
                    optionalSettingsCount: x,
                  }}
                />
              )}
            </span>
            {o ? (
              <ChevronUpIcon width={12} height={12} />
            ) : (
              <ChevronDownIcon width={12} height={12} />
            )}
          </button>
          {o ? (
            <div className="pt-2 border-s border-slate-200 dark:border-slate-800 ms-1.5 ps-4 space-y-4">
              {optionalSettings.map((e) =>
                b({
                  setting: e,
                  required: false,
                }),
              )}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
