import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useHostedUser } from "./HostedUserProvider.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import { joinClassNames } from "../ChatUtilities.jsx";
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
let messageE4hqYD = {
  id: "E4hqYD",
};
let items = ["firstName", "lastName", "aboutMe"];
let callback = (profile) => ({
  firstName: profile?.firstName || "",
  lastName: profile?.lastName || "",
  aboutMe: profile?.aboutMe || "",
});
function AccountProfileSection() {
  let { i18n, _: _10 } = useLingui(),
    { user, loadUser } = useHostedUser(),
    [state, setState] = React.useState(() => callback(user?.profile)),
    [flag, setFlag] = React.useState(false),
    [state2, setState2] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    state3 = callback(user?.profile),
    _ = items.some((item) => state[item] !== state3[item]),
    isMissing = !!state.firstName.trim() && !!state.lastName.trim(),
    [flag3, setFlag3] = React.useState(false),
    [isDisabled, setIsDisabled] = React.useState(false),
    callback2 = async () => {
      setFlag3(false);
      (await loadUser()) || setFlag3(true);
    },
    handleClick = async () => {
      setIsDisabled(true);
      await callback2();
      setIsDisabled(false);
    };
  React.useEffect(() => {
    user || callback2();
  }, []);
  let isMissing2 = !!user,
    isDisabled2 = flag || !isMissing2,
    ref = React.useRef(state3);
  React.useEffect(() => {
    let current = ref.current,
      callbackResult = callback(user?.profile);
    ref.current = callbackResult;
    user &&
      setState((previousState) =>
        items.some((item) => previousState[item] !== current[item])
          ? previousState
          : callbackResult,
      );
  }, [user, user?.profile]);
  let handleChange = (event) => {
      setState((previousState) => ({
        ...previousState,
        [event.target.name]: event.target.value,
      }));
    },
    handleSubmit = async (event) => {
      event.preventDefault();
      if (_ && !isDisabled2) {
        if (!isMissing) return void setFlag2(true);
        setFlag2(false);
        setFlag(true);
        setState2(null);
        try {
          let response = await fetch("/api/hosted-users/users/self", {
            headers: {
              "Content-Type": "application/json",
            },
            method: "PUT",
            body: JSON.stringify({
              ...(user?.profile || {}),
              ...state,
            }),
          });
          if (response.status >= 400) {
            let value = await response.json().catch(() => null);
            setState2(value?.userMessage || i18n._(messageE4hqYD));
            return;
          }
          await loadUser();
          toast.success(
            _10({
              id: "HwT181",
            }),
          );
        } catch (error) {
          console.error("Error on saving account information", error);
          setState2(i18n._(messageE4hqYD));
        } finally {
          setFlag(false);
        }
      }
    };
  return (
    <section
      data-element-id="account-profile-section"
      aria-labelledby="account-profile-title"
    >
      <FormTitle id="account-profile-title">
        <Trans id="vERlcd" />
      </FormTitle>
      {!user && flag3 ? (
        <Row
          role="alert"
          align="start"
          gap="2"
          mt="3"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <Stack minZero grow>
            <div>
              <Trans id="Soan3g" />
            </div>
            <ThemedButton
              data-element-id="account-profile-retry-button"
              className="mt-2"
              size="compact"
              theme="light-slate"
              disabled={isDisabled}
              onClick={handleClick}
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="KDw4GX" />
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
              <Trans id="V1EGGU" />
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
              aria-invalid={flag2 && !state.firstName.trim()}
              aria-describedby={
                flag2 && !state.firstName.trim()
                  ? "account-profile-first-name-error"
                  : undefined
              }
              value={state.firstName}
              onChange={handleChange}
              disabled={isDisabled2}
            />
            {flag2 && !state.firstName.trim() ? (
              <Text
                id="account-profile-first-name-error"
                role="alert"
                scale="sm"
                tone="danger"
              >
                <Trans id="z6E_9b" />
              </Text>
            ) : null}
          </FieldLabel>
          <FieldLabel layout="column" gap="2">
            <FormLabel as="span">
              <Trans id="1ZaQUH" />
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
              aria-invalid={flag2 && !state.lastName.trim()}
              aria-describedby={
                flag2 && !state.lastName.trim()
                  ? "account-profile-last-name-error"
                  : undefined
              }
              value={state.lastName}
              onChange={handleChange}
              disabled={isDisabled2}
            />
            {flag2 && !state.lastName.trim() ? (
              <Text
                id="account-profile-last-name-error"
                role="alert"
                scale="sm"
                tone="danger"
              >
                <Trans id="CTmwwP" />
              </Text>
            ) : null}
          </FieldLabel>
        </ResponsiveGrid>
        <FieldLabel layout="column" gap="2">
          <FormLabel as="span">
            <Trans id="IJbwnu" />
          </FormLabel>
          <StyledTextarea
            data-element-id="account-profile-about-me-input"
            name="aboutMe"
            rows={2}
            className="py-2.5"
            placeholder={_10({
              id: "OkNqiK",
            })}
            value={state.aboutMe}
            onChange={handleChange}
            disabled={isDisabled2}
          />
        </FieldLabel>
        {state2 ? <ErrorNotice role="alert">{state2}</ErrorNotice> : null}
        <WrappingRow justify="end" gap="2">
          {_ ? (
            <ThemedButton
              data-element-id="account-profile-discard-button"
              theme="light-slate"
              disabled={isDisabled2}
              onClick={() => {
                setState2(null);
                setFlag2(false);
                setState(state3);
              }}
            >
              <Trans id="3EbjfR" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="account-profile-save-button"
            type="submit"
            disabled={flag || !_}
          >
            {flag ? <LoadingSpinner /> : null}
            <Trans id="j2PX0f" />
          </ThemedButton>
        </WrappingRow>
      </Column>
    </section>
  );
}
export { AccountProfileSection };
