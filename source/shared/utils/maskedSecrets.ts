const MASKED_SECRET_PREFIX = "__TM_MASKED_SECRET__";
export const maskSecret = (secret: string) => {
  if (!secret) return secret;
  const secretText = String(secret);
  return MASKED_SECRET_PREFIX + (secretText.length > 3 ? secretText.slice(-3) : "");
};

export const isMaskedSecret = (value: unknown): value is string =>
  typeof value == "string" && value.startsWith(MASKED_SECRET_PREFIX);

export const getMaskedSecretSuffix = (value: unknown) =>
  isMaskedSecret(value) ? value.slice(MASKED_SECRET_PREFIX.length) : "";
