const MASKED_SECRET_PREFIX = "__TM_MASKED_SECRET__";
export const maskSecret = (secret) => {
  if (!secret) return secret;
  const secretText = String(secret);
  return MASKED_SECRET_PREFIX + (secretText.length > 3 ? secretText.slice(-3) : "");
};

export const isMaskedSecret = (lastSentValue) =>
  typeof lastSentValue == "string" && lastSentValue.startsWith(MASKED_SECRET_PREFIX);

export const getMaskedSecretSuffix = (lastSentValue) =>
  isMaskedSecret(lastSentValue) ? lastSentValue.slice(MASKED_SECRET_PREFIX.length) : "";
