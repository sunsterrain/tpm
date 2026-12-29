import type { ComponentProps, Dispatch, ReactNode, RefObject, SetStateAction } from "react";
import { Button } from "../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";
import { MailIcon } from "../../shared/icons/MailIcon.tsx";

import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

import { SmallWarningIcon } from "./ui/SmallWarningIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { HostConfig } from "../../shared/types";

function OrgLoginAccountRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center my-3 gap-2 rounded-xl bg-slate-100 px-4 py-2.5 font-semibold text-slate-900 dark:bg-white/10 dark:text-white"
      {...props}
    />
  );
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
      <div className="my-4">
        <div className="text-sm text-slate-600 dark:text-slate-400">
          <Trans id="If you have an account with this email, you will receive an email with a code." />
        </div>
        <OrgLoginAccountRow>
          <MailIcon className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
          <span className="min-w-0 break-all">{email}</span>
        </OrgLoginAccountRow>
        <div className="mb-2 text-slate-900 dark:text-white block text-sm font-semibold">
          <Trans id="Enter the code here" />
        </div>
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
      </div>
      {!hostConfig.alternativeLoginSupported || useAltLogin ? null : (
        <div className="text-sm text-slate-600 dark:text-slate-400">
          <Trans
            id="Don't see the email? Check your spam folder. If you have problem receiving emails from our system, try using our <0>Alternative Login</0>."
            components={{
              0: (
                <Button
                  data-element-id="org-login-alternative-method-button"
                  className="text-blue-600 dark:text-blue-400 font-medium underline"
                  onClick={() => {
                    setUseAltLogin(true);
                    setIsCodeSent(false);
                  }}
                />
              ),
            }}
          />
        </div>
      )}
      {organizationLoginFailedMessage ? (
        <div
          role="alert"
          className="flex items-center gap-2 my-3 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
        >
          <SmallWarningIcon />
          {organizationLoginFailedMessage}
        </div>
      ) : null}
      <div className="flex items-center mt-4 gap-2">
        <ThemedButton
          data-element-id="org-login-verify-code-button"
          className="!text-sm !h-11 grow"
          theme="slate"
          onClick={verifyLoginCode}
          disabled={isBusy || !loginCode}
        >
          {isBusy ? <LoadingSpinner /> : null}
          <Trans id="Submit" />
        </ThemedButton>
        <ThemedButton
          data-element-id="org-login-cancel-code-button"
          className="!text-sm !h-11"
          theme="transparent"
          onClick={() => setIsCodeSent(false)}
          disabled={isBusy}
        >
          <Trans id="Cancel" />
        </ThemedButton>
      </div>
    </div>
  );
}
