import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { secretEditButtonClasses } from "../ProviderSettings.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { maskSecret } from "../ProviderCatalog.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { handleI18nText } from "./handleI18nText.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ProviderSettingsSecretEditButtonView({
  provider,
  setting,
  savedValue,
  draftValue,
  disabled = false,
  showEditButton = true,
  autoFocus = false,
  onChange,
}) {
  let { i18n, _: _ } = useLingui(),
    inputRef = React.useRef(null),
    matches = void 0 !== draftValue;
  return (React.useEffect(() => {
    autoFocus && inputRef.current?.focus();
  }, [autoFocus]),
  savedValue && !matches) ? (
    <div className="flex items-center gap-2 rounded-xl h-11 px-3 text-neutral-400 bg-gray-200 dark:bg-gray-700 dark:text-neutral-500">
      <Text
        as="span"
        dir="ltr"
        tone="strong"
        scale="sm"
        truncate
        className="min-w-0 flex-1"
      >
        {maskSecret(savedValue)}
      </Text>
      {showEditButton ? (
        <button
          data-element-id="provider-settings-secret-edit-button"
          data-element-key={setting.name}
          type="button"
          disabled={disabled}
          onClick={() => onChange("")}
          className={joinClassNames("shrink-0 -me-2", secretEditButtonClasses)}
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "ePK91l",
          })}
          aria-label={_({
            id: "ePK91l",
          })}
        >
          <EditPencilIcon className="w-5 h-5" />
        </button>
      ) : null}
    </div>
  ) : (
    <input
      dir="auto"
      data-element-id="provider-settings-secret-input"
      data-element-key={setting.name}
      ref={inputRef}
      id={provider.id + setting.name}
      className="min-w-0 w-full rounded-xl h-11 border-none bg-slate-100 px-3 text-sm text-slate-900 placeholder:text-slate-400 placeholder:opacity-70 focus:ring-0 disabled:text-neutral-400 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-500"
      value={draftValue ?? ""}
      onChange={(event) => onChange(event.target.value)}
      type="text"
      autoComplete="off"
      placeholder={_({
        id: "tp5ZaW",
        values: {
          0: handleI18nText({
            i18n,
            text: setting.label,
          }),
        },
      })}
      disabled={disabled}
      autoFocus={matches || autoFocus}
    />
  );
}
