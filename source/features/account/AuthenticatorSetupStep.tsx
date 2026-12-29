import { Box } from "../../shared/ui/Box.tsx";
import {
  RecoveryCodesColumn,
  QrCodeFrame,
  QrCodeErrorText,
  SetupKeySection,
  ManualKeyRow,
  MfaSetupKeyCodeText,
} from "./MfaRecoveryCodesPanelElements.tsx";
import { Trans, useLingui } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SmallClipboardIcon } from "./ui/SmallClipboardIcon.tsx";
import type { MouseEvent } from "react";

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
  const { _ } = useLingui();
  return (
    <RecoveryCodesColumn>
      <QrCodeFrame>
        {qrCodeURL && !isStarting ? (
          <Box
            as="img"
            src={qrCodeURL}
            alt={_({
              id: "fx_ldP" /* QR code to add TypingMind to your authenticator app */,
            })}
            fullWidth
            fullHeight
          />
        ) : hasQRCodeFailed ? (
          <QrCodeErrorText>
            <Trans id="BO_nbg" /* Couldn't show the QR code. Enter the key instead. */ />
          </QrCodeErrorText>
        ) : (
          <LoadingSpinner />
        )}
      </QrCodeFrame>
      <SetupKeySection>
        <div>
          <FormLabel as="div">
            <Trans id="5Onwpd" /* Setup key */ />
          </FormLabel>
          <Paragraph mt="0.5" look="muted">
            <Trans
              id="SaiVRo" /* If you can't scan the QR code, enter this key in your authenticator app. */
            />
          </Paragraph>
          <ManualKeyRow>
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
              aria-label={_({
                id: "PeJVpn" /* Copy setup key */,
              })}
            >
              <SmallClipboardIcon />
            </ThemedButton>
          </ManualKeyRow>
        </div>
      </SetupKeySection>
    </RecoveryCodesColumn>
  );
}
