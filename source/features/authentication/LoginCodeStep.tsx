import type { ComponentProps, Dispatch, ReactNode, RefObject, SetStateAction } from "react";

import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.tsx";

import { CompactPrimaryButton } from "./ui/CompactPrimaryButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

interface LoginCodeStepProps {
  email: ReactNode;
  codeInputRef: RefObject<HTMLInputElement>;
  isSubmitting: boolean;
  loginCode: string;
  setLoginCode: Dispatch<SetStateAction<string>>;
  verifyLogin: () => void;
  useAltLogin: boolean;
  setUseAltLogin: Dispatch<SetStateAction<boolean>>;
  setIsCodeSent: Dispatch<SetStateAction<boolean>>;
  errorMessage: ReactNode;
}

export function LoginCodeStep({
  email,
  codeInputRef,
  isSubmitting,
  loginCode,
  setLoginCode,
  verifyLogin,
  useAltLogin,
  setUseAltLogin,
  setIsCodeSent,
  errorMessage,
}: LoginCodeStepProps) {
  return (
    <div>
      <div className="my-4">
        <div>
          <Trans id="We've sent a code to your email. Please check your inbox (or spam folder) and enter the code below." />
        </div>
        <LoginEmailDisplay>{email}</LoginEmailDisplay>
        <div className="my-1 font-semibold">
          <Trans id="Enter the code here:" />
        </div>
        <LoginCodeInput
          data-element-id="login-code-input"
          ref={codeInputRef}
          type="text"
          disabled={isSubmitting}
          placeholder="XXXXXXXX"
          value={loginCode}
          onChange={(event) => setLoginCode(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              verifyLogin();
            }
          }}
        />
      </div>
      {useAltLogin ? null : (
        <div className="text-xs">
          <Trans
            id="Don't see the email? Check your spam folder. If you have problem receiving emails from our system, try using our <0>Alternative Login</0>."
            components={{
              0: (
                <LinkButton
                  data-element-id="login-alternative-method-button"
                  className="font-medium"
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
      {errorMessage && <BoldErrorMessage className="text-center">{errorMessage}</BoldErrorMessage>}
      <div className="flex items-center justify-center my-4 gap-2">
        <CompactPrimaryButton
          data-element-id="login-verify-code-button"
          onClick={verifyLogin}
          disabled={isSubmitting || !loginCode}
        >
          {isSubmitting ? <LoadingSpinner /> : null}
          <Trans id="Submit" />
        </CompactPrimaryButton>
        <LoginCancelCodeButton
          data-element-id="login-cancel-code-button"
          onClick={() => setIsCodeSent(false)}
          disabled={isSubmitting}
        >
          <Trans id="Cancel" />
        </LoginCancelCodeButton>
      </div>
    </div>
  );
}

function LoginEmailDisplay(props: ComponentProps<"div">) {
  return (
    <div
      className="font-semibold text-lg p-2 text-center bg-gray-100 my-2 rounded-md dark:bg-gray-700"
      {...props}
    />
  );
}

function LoginCodeInput(props: FieldProps) {
  return (
    <Field
      variant="raisedLight"
      className="rounded-md py-2 w-full px-3 text-xl text-center"
      layout="none"
      {...props}
    />
  );
}

function LoginCancelCodeButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors text-sm px-3 py-2 border disabled:cursor-default text-black dark:text-white border-transparent disabled:bg-gray-400 disabled:text-white"
      {...props}
    />
  );
}
