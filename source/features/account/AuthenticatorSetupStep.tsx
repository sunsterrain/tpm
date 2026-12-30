import type { ComponentProps, MouseEvent } from "react";

import { Trans, useLingui } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SmallClipboardIcon } from "./ui/SmallClipboardIcon.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface AuthenticatorSetupStepProps {
  qrCodeURL: string;
  isStarting: boolean;
  hasQRCodeFailed: boolean;
  setupDetails: any;
  copySetupSecret: (event: MouseEvent<any>) => void;
}

export function AuthenticatorSetupStep({
  qrCodeURL,
  isStarting,
  hasQRCodeFailed,
  setupDetails,
  copySetupSecret,
}: AuthenticatorSetupStepProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-5">
      <QrCodeFrame>
        {qrCodeURL && !isStarting ? (
          <img
            src={qrCodeURL}
            alt={translate("QR code to add TypingMind to your authenticator app")}
            className="w-full h-full"
          />
        ) : hasQRCodeFailed ? (
          <p className="px-2 text-center text-xs text-slate-600">
            <Trans id="Couldn't show the QR code. Enter the key instead." />
          </p>
        ) : (
          <LoadingSpinner />
        )}
      </QrCodeFrame>
      <div className="min-w-0 flex-1 space-y-3 text-sm">
        <div>
          <FormLabel as="div">
            <Trans id="Setup key" />
          </FormLabel>
          <HelpText className="mt-0.5">
            <Trans id="If you can't scan the QR code, enter this key in your authenticator app." />
          </HelpText>
          <div className="flex items-center mt-1.5 gap-2 rounded-xl bg-slate-100 py-1 ps-3 pe-1 dark:bg-white/10">
            <MfaSetupKeyCodeText data-element-id="mfa-setup-key">
              {setupDetails?.secret
                ? setupDetails.secret
                    .replace(/\s/g, "")
                    .match(/.{1,4}/g)
                    ?.join(" ") || setupDetails.secret
                : " "}
            </MfaSetupKeyCodeText>
            <ThemedButton
              data-element-id="mfa-setup-copy-key-button"
              size="compact"
              theme="transparent"
              onClick={copySetupSecret}
              disabled={!setupDetails?.secret}
              aria-label={translate("Copy setup key")}
            >
              <SmallClipboardIcon />
            </ThemedButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function QrCodeFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0 p-1 rounded-xl border bg-white w-40 h-40"
      {...props}
    />
  );
}

function MfaSetupKeyCodeText(props: ComponentProps<"code">) {
  return (
    <code
      className="text-slate-900 dark:text-white text-sm min-w-0 flex-1 break-words font-mono min-h-[2.5rem]"
      {...props}
    />
  );
}
