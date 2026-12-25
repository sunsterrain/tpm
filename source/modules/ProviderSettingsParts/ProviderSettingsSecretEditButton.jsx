import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { secretEditButtonClasses } from "../ProviderSettings.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { maskSecret } from "../ProviderCatalog.jsx";
import { useLingui } from "@lingui/react";
import { useEffect, useRef } from "react";
import { translateApiSettingText } from "./handleI18nText.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
  const matches = draftValue !== undefined;
  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);
  return savedValue && !matches ? (
    <Stack
      fill="gray"
      layout="row"
      align="center"
      gap="2"
      rounded="xl"
      px="3"
      h="11"
      className="text-neutral-400 dark:text-neutral-500"
    >
      <Text dir="ltr" minZero grow truncate scale="sm" tone="strong">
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
            id: "ePK91l" /* Edit */,
          })}
          aria-label={_({
            id: "ePK91l" /* Edit */,
          })}
        >
          <EditPencilIcon className="w-5 h-5" />
        </button>
      ) : null}
    </Stack>
  ) : (
    <Field
      dir="auto"
      data-element-id="provider-settings-secret-input"
      data-element-key={setting.name}
      ref={inputRef}
      id={provider.id + setting.name}
      fill="slate"
      tone="strong"
      rounded="xl"
      padding="x3"
      fullWidth
      text="sm"
      borderless
      h="11"
      hint="slateLight"
      minZero
      className="placeholder:opacity-70 focus:ring-0 disabled:text-neutral-400 dark:placeholder:text-slate-500"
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
      autoFocus={matches || autoFocus}
    />
  );
}
