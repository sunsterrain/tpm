import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { MutedText } from "../../shared/ui/MutedText.tsx";
import { Trans } from "@lingui/react";
import { MailIcon } from "../../shared/icons/MailIcon.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SmallWarningIcon } from "./ui/SmallWarningIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { HostConfig } from "../../shared/types";
import type { Dispatch, ReactNode, RefObject, SetStateAction, ComponentProps } from "react";

function OrgLoginAccountRow(props: StackProps) {
  return (
    <CenteredRow
      my="3"
      gap="2"
      rounded="xl"
      fill="slateMist"
      px="4"
      py="2.5"
      weight="semibold"
      extraClassName="text-slate-900 dark:bg-white/10 dark:text-white"
      {...props}
    />
  );
}

function OrgLoginAccountIcon(props: ComponentProps<typeof MailIcon>) {
  return <MailIcon className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" {...props} />;
}

interface OrgLoginCodeStepProps {
  email: string;
  loginCodeInputRef: RefObject<any>;
  isBusy: boolean;
  loginCode: string;
  setLoginCode: Dispatch<SetStateAction<string>>;
  verifyLoginCode: () => void;
  hostConfig: HostConfig;
  useAltLogin: boolean;
  setUseAltLogin: Dispatch<SetStateAction<boolean>>;
  setIsCodeSent: Dispatch<SetStateAction<boolean>>;
  organizationLoginFailedMessage: ReactNode;
}

export function OrgLoginCodeStep({
  email,
  loginCodeInputRef,
  isBusy,
  loginCode,
  setLoginCode,
  verifyLoginCode,
  hostConfig,
  useAltLogin,
  setUseAltLogin,
  setIsCodeSent,
  organizationLoginFailedMessage,
}: OrgLoginCodeStepProps) {
  return (
    <div data-element-id="org-login-code-panel">
      <Stack my="4">
        <MutedText>
          <Trans
            id="PmlOY8" /* If you have an account with this email, you will receive an email with a code. */
          />
        </MutedText>
        <OrgLoginAccountRow>
          <OrgLoginAccountIcon />
          <Text minZero breakAll>
            {email}
          </Text>
        </OrgLoginAccountRow>
        <Stack mb="2" tone="strong" layout="block" textSize="sm" weight="semibold">
          <Trans id="qF0AL2" /* Enter the code here */ />
        </Stack>
        <StyledTextInput
          data-element-id="org-login-code-input"
          ref={loginCodeInputRef}
          type="text"
          disabled={isBusy}
          placeholder="XXXXXXXX"
          value={loginCode}
          onChange={(event) => setLoginCode(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              verifyLoginCode();
            }
          }}
        />
      </Stack>
      {!hostConfig.alternativeLoginSupported || useAltLogin ? null : (
        <MutedText>
          <Trans
            id="4-9ATe"
            /* Don't see the email? Check your spam folder. If you have problem receiving emails from our... */ components={{
              0: (
                <Button
                  data-element-id="org-login-alternative-method-button"
                  tone="link"
                  weight="medium"
                  underline
                  onClick={() => {
                    setUseAltLogin(true);
                    setIsCodeSent(false);
                  }}
                />
              ),
            }}
          />
        </MutedText>
      )}
      {organizationLoginFailedMessage ? (
        <Row role="alert" gap="2" my="3" surface="errorNotice">
          <SmallWarningIcon />
          {organizationLoginFailedMessage}
        </Row>
      ) : null}
      <Row mt="4" gap="2">
        <ThemedButton
          data-element-id="org-login-verify-code-button"
          text="sm"
          height="11"
          grow="fill"
          theme="slate"
          onClick={verifyLoginCode}
          disabled={isBusy || !loginCode}
        >
          {isBusy ? <LoadingSpinner /> : null}
          <Trans id="hQRttt" /* Submit */ />
        </ThemedButton>
        <ThemedButton
          data-element-id="org-login-cancel-code-button"
          text="sm"
          height="11"
          theme="transparent"
          onClick={() => setIsCodeSent(false)}
          disabled={isBusy}
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </ThemedButton>
      </Row>
    </div>
  );
}
