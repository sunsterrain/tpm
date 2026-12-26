import { tooltip } from "../../shared/ui/tooltip.js";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { secretEditButtonClasses } from "./providerSettingsConstants.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { maskSecret } from "./ProviderCatalog.js";
import { useLingui } from "@lingui/react";
import { useEffect, useRef } from "react";
import { translateApiSettingText } from "./translateApiSettingText.js";
import { ProviderSettingField } from "./ui/ProviderSettingField.jsx";
import { MaskedSecretText, SavedSecretRow } from "./ProviderSettingsSecretEditButtonElements.jsx";

export function ProviderSettingsSecretEditButton({
  provider,
  setting,
  savedValue,
  draftValue,
  disabled = false,
  showEditButton = true,
  autoFocus = false,
  onChange,
}) {
  const { i18n, _ } = useLingui();
  const inputRef = useRef(null);
  const hasDraftValue = draftValue !== undefined;
  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);
  return savedValue && !hasDraftValue ? (
    <SavedSecretRow>
      <MaskedSecretText dir="ltr">{maskSecret(savedValue)}</MaskedSecretText>
      {showEditButton ? (
        <button
          data-element-id="provider-settings-secret-edit-button"
          data-element-key={setting.name}
          type="button"
          disabled={disabled}
          onClick={() => onChange("")}
          className={joinClassNames("shrink-0 -me-2", secretEditButtonClasses)}
          {...tooltip(
            _({
              id: "ePK91l" /* Edit */,
            }),
          )}
          aria-label={_({
            id: "ePK91l" /* Edit */,
          })}
        >
          <EditPencilIcon className="w-5 h-5" />
        </button>
      ) : null}
    </SavedSecretRow>
  ) : (
    <ProviderSettingField
      dir="auto"
      data-element-id="provider-settings-secret-input"
      data-element-key={setting.name}
      ref={inputRef}
      id={provider.id + setting.name}
      minZero
      value={draftValue ?? ""}
      onChange={(event) => onChange(event.target.value)}
      type="text"
      autoComplete="off"
      placeholder={_({
        id: "tp5ZaW" /* Enter {0} */,
        values: {
          0: translateApiSettingText({
            i18n,
            text: setting.label,
          }),
        },
      })}
      disabled={disabled}
      autoFocus={hasDraftValue || autoFocus}
    />
  );
}
