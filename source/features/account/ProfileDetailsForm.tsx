import { RequiredNameField } from "./RequiredNameField.tsx";
import { Trans, useLingui } from "@lingui/react";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { ChangeEventHandler, Dispatch, SetStateAction, SubmitEvent } from "react";
import { Notice } from "../../shared/ui/Notice.tsx";

interface ProfileDetailsFormProps {
  handleSubmit: (event: SubmitEvent<any>) => void;
  profileDraft: { firstName: string; lastName: string; aboutMe: string };
  showValidation: boolean;
  handleChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  isFormDisabled: boolean;
  userMessage: string | null;
  hasUnsavedChanges: boolean;
  setUserMessage: Dispatch<SetStateAction<string | null>>;
  setShowValidation: Dispatch<SetStateAction<boolean>>;
  setProfileDraft: (profileFormValues: {
    firstName: string;
    lastName: string;
    aboutMe: string;
  }) => void;
  profileFormValues: { firstName: string; lastName: string; aboutMe: string };
  isSaving: boolean;
}

export function ProfileDetailsForm({
  handleSubmit,
  profileDraft,
  showValidation,
  handleChange,
  isFormDisabled,
  userMessage,
  hasUnsavedChanges,
  setUserMessage,
  setShowValidation,
  setProfileDraft,
  profileFormValues,
  isSaving,
}: ProfileDetailsFormProps) {
  const { _: translate } = useLingui();
  return (
    <form
      data-element-id="account-profile-form"
      className="flex flex-col mt-3 gap-5"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <RequiredNameField
          elementId="account-profile-first-name"
          name="firstName"
          autoComplete="given-name"
          label={<Trans id="First name" />}
          errorText={<Trans id="Enter your first name." />}
          value={profileDraft.firstName}
          showValidation={showValidation}
          onChange={handleChange}
          disabled={isFormDisabled}
        />
        <RequiredNameField
          elementId="account-profile-last-name"
          name="lastName"
          autoComplete="family-name"
          label={<Trans id="Last name" />}
          errorText={<Trans id="Enter your last name." />}
          value={profileDraft.lastName}
          showValidation={showValidation}
          onChange={handleChange}
          disabled={isFormDisabled}
        />
      </div>
      <label className="flex flex-col gap-2">
        <FormLabel as="span">
          <Trans id="About me" />
        </FormLabel>
        <StyledTextarea
          data-element-id="account-profile-about-me-input"
          name="aboutMe"
          rows={2}
          className="py-2.5"
          placeholder={translate("Product designer, Growth team")}
          value={profileDraft.aboutMe}
          onChange={handleChange}
          disabled={isFormDisabled}
        />
      </label>
      {userMessage ? (
        <Notice tone="error" role="alert">
          {userMessage}
        </Notice>
      ) : null}
      <div className="flex flex-wrap justify-end gap-2">
        {hasUnsavedChanges ? (
          <ThemedButton
            data-element-id="account-profile-discard-button"
            theme="light-slate"
            disabled={isFormDisabled}
            onClick={() => {
              setUserMessage(null);
              setShowValidation(false);
              setProfileDraft(profileFormValues);
            }}
          >
            <Trans id="Discard changes" />
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="account-profile-save-button"
          type="submit"
          disabled={isSaving || !hasUnsavedChanges}
        >
          {isSaving ? <LoadingSpinner /> : null}
          <Trans id="Save profile" />
        </ThemedButton>
      </div>
    </form>
  );
}
