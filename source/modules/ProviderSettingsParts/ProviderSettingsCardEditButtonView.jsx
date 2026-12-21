import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { secretEditButtonClasses } from "../ProviderSettings.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ProviderSettingsActionsMenuView } from "./ProviderSettingsActionsMenuView.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsSecretEditButtonView.jsx";
import { handleI18nText } from "./handleI18nText.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProviderSettingsFieldToggleView } from "./ProviderSettingsFieldToggleView.jsx";
export function ProviderSettingsCardEditButtonView({
  provider,
  settings,
  draftSettings = {},
  requiredSettings = [],
  optionalSettings = [],
  editing = false,
  loading = false,
  shouldTest = false,
  error,
  variant = "card",
  showActionsMenu = true,
  autoFocus = false,
  onSettingFieldChange,
  onSubmit,
  onCancel,
  onClearSettings,
  onTestConnection,
}) {
  let { i18n, _: R } = useLingui(),
    [T, I] = React.useState(false),
    P = requiredSettings.find((e) => settings?.[e.name]),
    z = !!P,
    K = z && void 0 === draftSettings[P.name],
    U = requiredSettings[0] ? provider.id + requiredSettings[0].name : void 0,
    _ =
      z &&
      !!onTestConnection &&
      !!(provider.testModelID || provider.testAPIKeyEndpoint),
    X =
      showActionsMenu && (_ || z) ? (
        <ProviderSettingsActionsMenuView
          disabled={loading}
          canTestConnection={_}
          canClearSettings={z}
          onTestConnection={onTestConnection}
          onClearSettings={onClearSettings}
        />
      ) : null,
    Y =
      loading && !editing ? (
        <div className="flex h-9 w-9 items-center justify-center">
          <LoadingSpinner width={20} height={20} />
        </div>
      ) : (
        X
      ),
    q = (
      <div className="min-w-0 flex-1 space-y-2">
        {requiredSettings.map((n, l) => (
          <ProviderSettingsSecretEditButtonView
            provider={provider}
            setting={n}
            savedValue={settings?.[n.name]}
            draftValue={draftSettings[n.name]}
            disabled={loading}
            showEditButton={false}
            autoFocus={autoFocus && 0 === l}
            onChange={(e) => onSettingFieldChange?.(n.name, e)}
            key={n.name}
          />
        ))}
      </div>
    ),
    V =
      K || X ? (
        <div className="flex shrink-0 items-center gap-1">
          {K ? (
            <button
              data-element-id="provider-settings-card-edit-button"
              type="button"
              disabled={loading}
              onClick={() => onSettingFieldChange?.(P.name, "")}
              className={joinClassNames("shrink-0", secretEditButtonClasses)}
              data-tooltip-id="global"
              data-tooltip-content={R({
                id: "ePK91l",
              })}
              aria-label={R({
                id: "ePK91l",
              })}
            >
              <EditPencilIcon className="w-5 h-5" />
            </button>
          ) : null}
          {Y ? <div className="hidden md:flex">{Y}</div> : null}
        </div>
      ) : null;
  return (
    <form
      data-element-id="provider-settings-card-form"
      data-element-key={provider.id}
      onSubmit={onSubmit}
      className={joinClassNames(
        "flex flex-col gap-2",
        "popup" === variant
          ? ""
          : "rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-transparent",
      )}
    >
      <div
        className={joinClassNames(
          "flex flex-col gap-2",
          "popup" === variant
            ? ""
            : "md:flex-row md:items-center md:justify-between",
        )}
      >
        <div
          className={joinClassNames(
            "flex gap-2 items-center h-fit",
            "popup" === variant ? "shrink-0" : "w-full md:w-[190px]",
          )}
        >
          {"popup" === variant ? (
            <label
              htmlFor={U}
              className="min-w-0 truncate text-sm font-semibold"
            >
              {handleI18nText({
                i18n,
                text: requiredSettings[0]?.label,
              })}{" "}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
            </label>
          ) : (
            <ReactJsxRuntime.Fragment>
              <ModelAndProviderIcons
                size="rounded-medium"
                defaultURL={provider.iconURL}
              />
              <label
                htmlFor={U}
                className="min-w-0 truncate text-sm font-semibold"
              >
                {provider.title}
              </label>
            </ReactJsxRuntime.Fragment>
          )}
          {provider.guideURL ? (
            <a
              data-element-id="provider-settings-card-guide-link"
              href={provider.guideURL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-slate-400 transition-colors hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400"
              data-tooltip-id="global"
              data-tooltip-content={R({
                id: "R70oN4",
              })}
              aria-label={R({
                id: "R70oN4",
              })}
            >
              <ExternalLinkIcon className="w-4 h-4" />
            </a>
          ) : null}
          {Y ? <div className="ms-auto shrink-0 md:hidden">{Y}</div> : null}
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {q}
          {V}
        </div>
      </div>
      {optionalSettings.length > 0 ? (
        <div className={"popup" === variant ? "" : "md:ps-[198px]"}>
          <button
            data-element-id="provider-settings-card-advanced-button"
            type="button"
            disabled={loading}
            onClick={() => I((e) => !e)}
            className={joinClassNames(
              "flex items-center gap-1.5 text-xs font-semibold text-blue-600 disabled:opacity-50 dark:text-blue-400",
              loading ? "" : "hover:underline",
            )}
          >
            {T ? (
              <ChevronDownIcon width={12} height={12} />
            ) : (
              <ChevronRightIcon width={12} height={12} />
            )}
            {T ? <Trans id="NNnsM0" /> : <Trans id="WwlM8F" />}
          </button>
          {T ? (
            <div className="ms-1.5 space-y-4 border-s border-slate-200 ps-4 pt-3 dark:border-white/10">
              {optionalSettings.map((n) => (
                <ProviderSettingsFieldToggleView
                  provider={provider}
                  setting={n}
                  savedValue={settings?.[n.name]}
                  draftValue={draftSettings[n.name]}
                  disabled={loading}
                  onChange={(e) => onSettingFieldChange?.(n.name, e)}
                  key={n.name}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      {editing ? (
        <div
          className={joinClassNames(
            "mt-2 flex gap-2",
            "popup" === variant ? "flex-row-reverse" : "md:ps-[198px]",
          )}
        >
          <ReactJsxRuntime.Fragment>
            <ThemedButton
              data-element-id="provider-settings-card-save-button"
              type="submit"
              theme="slate"
              disabled={loading}
              className="flex-1 md:flex-none"
            >
              {loading ? (
                <LoadingSpinner width={16} height={16} />
              ) : (
                <CheckIcon width={16} height={16} />
              )}
              {shouldTest ? <Trans id="S7g7Xb" /> : <Trans id="tfDRzk" />}
            </ThemedButton>
            <ThemedButton
              data-element-id="provider-settings-card-cancel-button"
              type="button"
              theme="transparent"
              disabled={loading}
              className="flex-1 md:flex-none"
              onClick={onCancel}
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
          </ReactJsxRuntime.Fragment>
        </div>
      ) : null}
      {error ? (
        <p
          className={joinClassNames(
            "mt-1 text-sm text-red-600 dark:text-red-400",
            "popup" === variant ? "" : "md:ps-[198px]",
          )}
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}
