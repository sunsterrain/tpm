import { Column } from "../../shared/ui/Column.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { RequiredNameField } from "./RequiredNameField.tsx";
import { Trans, useLingui } from "@lingui/react";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { ChangeEventHandler, Dispatch, SetStateAction, SubmitEvent } from "react";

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
    <Column as="form" data-element-id="account-profile-form" mt="3" gap="5" onSubmit={handleSubmit}>
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={4}
      >
        <RequiredNameField
          elementId="account-profile-first-name"
          name="firstName"
          autoComplete="given-name"
          label={<Trans id="V1EGGU" /* First name */ />}
          errorText={<Trans id="z6E_9b" /* Enter your first name. */ />}
          value={profileDraft.firstName}
          showValidation={showValidation}
          onChange={handleChange}
          disabled={isFormDisabled}
        />
        <RequiredNameField
          elementId="account-profile-last-name"
          name="lastName"
          autoComplete="family-name"
          label={<Trans id="1ZaQUH" /* Last name */ />}
          errorText={<Trans id="CTmwwP" /* Enter your last name. */ />}
          value={profileDraft.lastName}
          showValidation={showValidation}
          onChange={handleChange}
          disabled={isFormDisabled}
        />
      </ResponsiveGrid>
      <FieldLabel layout="column" gap="2">
        <FormLabel as="span">
          <Trans id="IJbwnu" /* About me */ />
        </FormLabel>
        <StyledTextarea
          data-element-id="account-profile-about-me-input"
          name="aboutMe"
          rows={2}
          className="py-2.5"
          placeholder={translate({
            id: "OkNqiK" /* Product designer, Growth team */,
          })}
          value={profileDraft.aboutMe}
          onChange={handleChange}
          disabled={isFormDisabled}
        />
      </FieldLabel>
      {userMessage ? <ErrorNotice role="alert">{userMessage}</ErrorNotice> : null}
      <WrappingRow justify="end" gap="2">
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
            <Trans id="3EbjfR" /* Discard changes */ />
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="account-profile-save-button"
          type="submit"
          disabled={isSaving || !hasUnsavedChanges}
        >
          {isSaving ? <LoadingSpinner /> : null}
          <Trans id="j2PX0f" /* Save profile */ />
        </ThemedButton>
      </WrappingRow>
    </Column>
  );
}
