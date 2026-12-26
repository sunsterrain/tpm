export const toPositiveNumber = (value: unknown): number =>
  Number.isFinite(value) && (value as number) > 0 ? (value as number) : 0;
