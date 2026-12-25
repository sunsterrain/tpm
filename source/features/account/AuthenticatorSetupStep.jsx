import {
  RecoveryCodesColumn,
  QrCodeFrame,
  QrCodeErrorText,
  SetupKeySection,
  ManualKeyRow,
  MfaSetupKeyCodeText,
} from "./MfaRecoveryCodesPanelElements.jsx";
import { Trans, useLingui } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SmallClipboardIcon } from "./ui/SmallClipboardIcon.jsx";

export function AuthenticatorSetupStep({
  qrCodeURL,
  isStarting,
  hasQRCodeFailed,
  setupDetails,
  copySetupSecret,
}) {
  const { _ } = useLingui();
  return (
    <RecoveryCodesColumn>
      <QrCodeFrame>
        {qrCodeURL && !isStarting ? (
          <img
            src={qrCodeURL}
            alt={_({
              id: "fx_ldP" /* QR code to add TypingMind to your authenticator app */,
            })}
            className="h-full w-full"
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
          <Paragraph mt="0.5" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
