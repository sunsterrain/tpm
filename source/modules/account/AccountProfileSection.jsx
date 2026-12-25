import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";

import { useLingui, Trans } from "@lingui/react";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { ERROR_NOTICE_CLASS } from "../ui/AccountFormStyles.jsx";
import { ErrorNotice } from "../components/ui/ErrorNotice.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { FormTitle } from "../components/ui/FormTitle.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineWarningIcon } from "../components/icons/InlineWarningIcon.jsx";
const couldntSaveProfileMessage = {
  id: "E4hqYD" /* Couldn't save your profile. Try again. */,
};
const items = ["firstName", "lastName", "aboutMe"];
const toProfileFormValues = (profile) => ({
  firstName: profile?.firstName || "",
  lastName: profile?.lastName || "",
  aboutMe: profile?.aboutMe || "",
});
function AccountProfileSection() {
  const { i18n, _: translate } = useLingui();
  const { user, loadUser } = useHostedUser();
  const [profileDraft, setProfileDraft] = useState(() =>
    toProfileFormValues(user?.profile),
  );
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const [userMessage, setUserMessage] = useState(null);
  const [showValidation, setShowValidation] = useState(false);
  const profileFormValues = toProfileFormValues(user?.profile);
  const _ = items.some(
    (item) => profileDraft[item] !== profileFormValues[item],
  );
  const isMissing =
    !!profileDraft.firstName.trim() && !!profileDraft.lastName.trim();
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const updateFlag = async () => {
    setHasLoadFailed(false);
    if (!(await loadUser())) {
      setHasLoadFailed(true);
    }
  };
  const handleClick = async () => {
    setIsDisabled(true);
    await updateFlag();
    setIsDisabled(false);
  };
  useEffect(() => {
    if (!user) {
      updateFlag();
    }
  }, []);
  const isMissing2 = !!user;
  const isDisabled2 = showLoadingSpinner || !isMissing2;
  const ref = useRef(profileFormValues);
  useEffect(() => {
    const current = ref.current;
    const toProfileFormValuesResult = toProfileFormValues(user?.profile);
    ref.current = toProfileFormValuesResult;
    if (user) {
      setProfileDraft((previousState) =>
        items.some((item) => previousState[item] !== current[item])
          ? previousState
          : toProfileFormValuesResult,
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
    if (_ && !isDisabled2) {
      if (!isMissing) {
        setShowValidation(true);
        return;
      }
      setShowValidation(false);
      setShowLoadingSpinner(true);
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
        setShowLoadingSpinner(false);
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
              disabled={isDisabled}
              onClick={handleClick}
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="KDw4GX" /* Try again */ />
            </ThemedButton>
          </Stack>
        </Row>
      ) : null}
      <Column
        as="form"
        data-element-id="account-profile-form"
        mt="3"
        gap="5"
        onSubmit={handleSubmit}
      >
        <ResponsiveGrid
          columns={{
            base: 1,
            sm: 2,
          }}
          gap={4}
        >
          <FieldLabel layout="column" gap="2">
            <FormLabel as="span">
              <Trans id="V1EGGU" /* First name */ />
              <Text aria-hidden="true" tone="danger">
                {" "}
                {"*"}
              </Text>
            </FormLabel>
            <StyledTextInput
              data-element-id="account-profile-first-name-input"
              name="firstName"
              autoComplete="given-name"
              aria-required="true"
              aria-invalid={showValidation && !profileDraft.firstName.trim()}
              aria-describedby={
                showValidation && !profileDraft.firstName.trim()
                  ? "account-profile-first-name-error"
                  : undefined
              }
              value={profileDraft.firstName}
              onChange={handleChange}
              disabled={isDisabled2}
            />
            {showValidation && !profileDraft.firstName.trim() ? (
              <Text
                id="account-profile-first-name-error"
                role="alert"
                scale="sm"
                tone="danger"
              >
                <Trans id="z6E_9b" /* Enter your first name. */ />
              </Text>
            ) : null}
          </FieldLabel>
          <FieldLabel layout="column" gap="2">
            <FormLabel as="span">
              <Trans id="1ZaQUH" /* Last name */ />
              <Text aria-hidden="true" tone="danger">
                {" "}
                {"*"}
              </Text>
            </FormLabel>
            <StyledTextInput
              data-element-id="account-profile-last-name-input"
              name="lastName"
              autoComplete="family-name"
              aria-required="true"
              aria-invalid={showValidation && !profileDraft.lastName.trim()}
              aria-describedby={
                showValidation && !profileDraft.lastName.trim()
                  ? "account-profile-last-name-error"
                  : undefined
              }
              value={profileDraft.lastName}
              onChange={handleChange}
              disabled={isDisabled2}
            />
            {showValidation && !profileDraft.lastName.trim() ? (
              <Text
                id="account-profile-last-name-error"
                role="alert"
                scale="sm"
                tone="danger"
              >
                <Trans id="CTmwwP" /* Enter your last name. */ />
              </Text>
            ) : null}
          </FieldLabel>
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
            disabled={isDisabled2}
          />
        </FieldLabel>
        {userMessage ? (
          <ErrorNotice role="alert">{userMessage}</ErrorNotice>
        ) : null}
        <WrappingRow justify="end" gap="2">
          {_ ? (
            <ThemedButton
              data-element-id="account-profile-discard-button"
              theme="light-slate"
              disabled={isDisabled2}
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
            disabled={showLoadingSpinner || !_}
          >
            {showLoadingSpinner ? <LoadingSpinner /> : null}
            <Trans id="j2PX0f" /* Save profile */ />
          </ThemedButton>
        </WrappingRow>
      </Column>
    </section>
  );
}
export { AccountProfileSection };
