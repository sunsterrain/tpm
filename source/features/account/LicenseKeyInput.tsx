import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import type { Dispatch, RefObject, SetStateAction } from "react";

interface LicenseKeyInputProps {
  inputRef: RefObject<any>;
  licenseKey: string;
  onChange: Dispatch<SetStateAction<string>>;
  isActivating: boolean;
  canSubmit: boolean;
  onSubmit: () => void;
}

/** License key text field. Enter submits it. */
export function LicenseKeyInput({
  inputRef,
  licenseKey,
  onChange,
  isActivating,
  canSubmit,
  onSubmit,
}: LicenseKeyInputProps) {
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
