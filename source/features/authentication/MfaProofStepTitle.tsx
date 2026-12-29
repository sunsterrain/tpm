import { Trans } from "@lingui/react";

interface MfaProofStepTitleProps {
  proofStep: string;
  isFirstFactor: boolean;
  domain: any;
}

export function MfaProofStepTitle({ proofStep, isFirstFactor, domain }: MfaProofStepTitleProps) {
  if (proofStep === "name" && isFirstFactor && domain)
    return (
      <Trans
        id="MYXSnN"
        /* Name this passkey to turn on 2FA. It works only at {domain}. To log in in the desktop app... */ values={{
          domain,
        }}
      />
    );
  if (proofStep === "name")
    return <Trans id="HLyVK-" /* Name this passkey to finish adding it. */ />;
  if (proofStep === "code")
    return <Trans id="O_6Ru0" /* Confirm it's you before you add a passkey. */ />;
  return (
    <Trans
      id="T0RvWL" /* Your browser will ask for your fingerprint, face, screen lock or a security key. */
    />
  );
}
