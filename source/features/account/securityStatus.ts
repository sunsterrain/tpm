import type { Translate } from "../../shared/types";
import type { I18n } from "@lingui/core";
import {
  getPasskeyDomains,
  LOW_RECOVERY_CODES_THRESHOLD,
  getUsablePasskeys,
} from "../authentication/MfaVerificationForm.tsx";

const MFA_OK_STATUSES = ["met", "verify_required"];

/** Turns the server's two-factor status into the facts the security page shows. */
export function describeSecurityStatus({
  json,
  canUsePasskeysHere,
  translate,
  i18n,
}: {
  json: Record<string, any>;
  canUsePasskeysHere: boolean;
  translate: Translate;
  i18n: I18n;
}) {
  const isMfaEnabled = !!json?.enabled;
  const hasAuthenticator = !!json?.totp;
  const passkeysItems = json?.passkeys?.items || [];
  const hasPasskeys = passkeysItems.length > 0;
  const hasOnlyPasskeys = isMfaEnabled && hasPasskeys && !hasAuthenticator;
  const canUsePasskey = canUsePasskeysHere && getUsablePasskeys(json).length > 0;
  const canAddPasskeyHere = canUsePasskeysHere && !!json?.passkeys?.canAddHere;
  const domainHere = json?.passkeys?.domainHere;
  const passkeyDomains = getPasskeyDomains(json).join(
    translate({
      id: "qEue6Q" /* or */,
    }),
  );
  const needsRecentProof = !json?.recentlyVerified;
  const isMfaSatisfied = MFA_OK_STATUSES.includes(json?.requirement?.state);
  const remaining = json?.recoveryCodes?.remaining ?? 0;
  const recoveryCodeTotal = json?.recoveryCodes?.total ?? 10;
  const hasRecoveryCodes = !!json?.recoveryCodes;
  const isLowOnRecoveryCodes = remaining > 0 && remaining <= LOW_RECOVERY_CODES_THRESHOLD;
  const addedDate = json?.totp?.createdAt
    ? i18n.date(new Date(json.totp.createdAt), {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;
  const isMfaAvailable = !!(json?.available || json?.enabled);
  return {
    isMfaEnabled,
    hasAuthenticator,
    passkeysItems,
    hasPasskeys,
    hasOnlyPasskeys,
    canUsePasskey,
    canAddPasskeyHere,
    domainHere,
    passkeyDomains,
    needsRecentProof,
    isMfaSatisfied,
    remaining,
    recoveryCodeTotal,
    hasRecoveryCodes,
    isLowOnRecoveryCodes,
    addedDate,
    isMfaAvailable,
  };
}
