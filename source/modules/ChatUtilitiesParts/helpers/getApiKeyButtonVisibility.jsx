export const getApiKeyButtonVisibility = (serverHostConfig) => {
  const isMissing =
    !serverHostConfig.managed ||
    (serverHostConfig.managed &&
      serverHostConfig.allowUserAPIKey &&
      serverHostConfig.requireLicenseKey);
  return {
    showAPIKeysButton:
      !serverHostConfig.managed ||
      (serverHostConfig.managed && serverHostConfig.allowUserAPIKey),
    showLicenseKeyButton: isMissing,
  };
};
