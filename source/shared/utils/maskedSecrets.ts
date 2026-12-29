const MASKED_SECRET_PREFIX = "__TM_MASKED_SECRET__";

export const isMaskedSecret = (value: unknown): value is string =>
  typeof value == "string" && value.startsWith(MASKED_SECRET_PREFIX);

export const getMaskedSecretSuffix = (value: unknown) =>
  isMaskedSecret(value) ? value.slice(MASKED_SECRET_PREFIX.length) : "";
