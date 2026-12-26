import { ProfileDetailsForm } from "./ProfileDetailsForm.jsx";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";

import { FormTitle } from "../../shared/ui/FormTitle.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";

import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.jsx";

const couldntSaveProfileMessage = {
  id: "E4hqYD" /* Couldn't save your profile. Try again. */,
};

const PROFILE_FIELDS = ["firstName", "lastName", "aboutMe"];
const toProfileFormValues = (profile) => ({
  firstName: profile?.firstName || "",
  lastName: profile?.lastName || "",
  aboutMe: profile?.aboutMe || "",
});

export function AccountProfileSection() {
  const { i18n, _: translate } = useLingui();
  const { user, loadUser } = useHostedUser();
  const [profileDraft, setProfileDraft] = useState(() =>
    toProfileFormValues(user?.profile),
  );
  const [isSaving, setIsSaving] = useState(false);
  const [userMessage, setUserMessage] = useState(null);
  const [showValidation, setShowValidation] = useState(false);
  const profileFormValues = toProfileFormValues(user?.profile);
  const hasUnsavedChanges = PROFILE_FIELDS.some(
    (item) => profileDraft[item] !== profileFormValues[item],
  );
  const hasFullName =
    !!profileDraft.firstName.trim() && !!profileDraft.lastName.trim();
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const loadUserOrFail = async () => {
    setHasLoadFailed(false);
    if (!(await loadUser())) {
      setHasLoadFailed(true);
    }
  };
  const retryLoadingUser = async () => {
    setIsRetrying(true);
    await loadUserOrFail();
    setIsRetrying(false);
  };
  useEffect(() => {
    if (!user) {
      loadUserOrFail();
    }
  }, []);
  const isSignedIn = !!user;
  const isFormDisabled = isSaving || !isSignedIn;
  const savedFormValuesRef = useRef(profileFormValues);
  useEffect(() => {
    const savedFormValues = savedFormValuesRef.current;
    const savedProfileValues = toProfileFormValues(user?.profile);
    savedFormValuesRef.current = savedProfileValues;
    if (user) {
      setProfileDraft((previousState) =>
        PROFILE_FIELDS.some(
          (item) => previousState[item] !== savedFormValues[item],
        )
          ? previousState
          : savedProfileValues,
      );
    }
  }, [user, user?.profile]);
  const handleChange = (event) => {
    setProfileDraft((previousState) => ({
      ...previousState,
      [event.target.name]: event.target.value,
    }));
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (hasUnsavedChanges && !isFormDisabled) {
      if (!hasFullName) {
        setShowValidation(true);
        return;
      }
      setShowValidation(false);
      setIsSaving(true);
      setUserMessage(null);
      try {
        const response = await fetch("/api/hosted-users/users/self", {
          headers: {
            "Content-Type": "application/json",
          },
          method: "PUT",
          body: JSON.stringify({
            ...(user?.profile || {}),
            ...profileDraft,
          }),
        });
        if (response.status >= 400) {
          const responseData = await response.json().catch(() => null);
          setUserMessage(
            responseData?.userMessage || i18n._(couldntSaveProfileMessage),
          );
          return;
        }
        await loadUser();
        toast.success(
          translate({
            id: "HwT181" /* Profile saved. */,
          }),
        );
      } catch (error) {
        console.error("Error on saving account information", error);
        setUserMessage(i18n._(couldntSaveProfileMessage));
      } finally {
        setIsSaving(false);
      }
    }
  };
  return (
    <section
      data-element-id="account-profile-section"
      aria-labelledby="account-profile-title"
    >
      <FormTitle id="account-profile-title">
        <Trans id="vERlcd" /* Profile */ />
      </FormTitle>
      {!user && hasLoadFailed ? (
        <Row
          role="alert"
          align="start"
          gap="2"
          mt="3"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <InlineWarningIcon />
          <Stack minZero grow>
            <div>
              <Trans id="Soan3g" /* Couldn't load your profile. */ />
            </div>
            <ThemedButton
              data-element-id="account-profile-retry-button"
              mt="2"
              size="compact"
              theme="light-slate"
              disabled={isRetrying}
              onClick={retryLoadingUser}
            >
              {isRetrying ? <LoadingSpinner /> : null}
              <Trans id="KDw4GX" /* Try again */ />
            </ThemedButton>
          </Stack>
        </Row>
      ) : null}
      <ProfileDetailsForm
        handleSubmit={handleSubmit}
        profileDraft={profileDraft}
        showValidation={showValidation}
        handleChange={handleChange}
        isFormDisabled={isFormDisabled}
        userMessage={userMessage}
        hasUnsavedChanges={hasUnsavedChanges}
        setUserMessage={setUserMessage}
        setShowValidation={setShowValidation}
        setProfileDraft={setProfileDraft}
        profileFormValues={profileFormValues}
        isSaving={isSaving}
      />
    </section>
  );
}
