import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { i18n as CoreI18n } from "@lingui/core";

/** License key text field. Enter submits it. */
export function LicenseKeyInput({
  inputRef,
  licenseKey,
  onChange,
  isActivating,
  canSubmit,
  onSubmit,
}) {
  return (
    <StyledTextInput
      data-element-id="settings-license-key-input"
      ref={inputRef}
      disabled={isActivating}
      aria-label={CoreI18n._({
        id: "x2eJEV" /* License key */,
      })}
      placeholder={CoreI18n._({
        id: "j_jUA8" /* Enter your license key here */,
      })}
      value={licenseKey}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" && canSubmit) {
          event.preventDefault();
          onSubmit();
        }
      }}
    />
  );
}
