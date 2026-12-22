export const computeTokenExpiryDate = (tokenCreatedAt, tokenData) => {
  if (!tokenCreatedAt || !tokenData?.expires_in) return null;
  const expires_in = tokenData.expires_in;
  return expires_in <= 0
    ? null
    : new Date(
        new Date(tokenCreatedAt).getTime() + 1e3 * expires_in,
      ).toISOString();
};
