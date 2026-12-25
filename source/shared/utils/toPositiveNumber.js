export const toPositiveNumber = (value) =>
  Number.isFinite(value) && value > 0 ? value : 0;
