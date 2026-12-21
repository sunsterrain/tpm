export let computeTokenExpiryDate = (value2, value3) => {
  if (!value2 || !value3?.expires_in) return null;
  let expires_in = value3.expires_in;
  return expires_in <= 0
    ? null
    : new Date(new Date(value2).getTime() + 1e3 * expires_in).toISOString();
};
