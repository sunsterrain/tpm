export const getApiKeyButtonVisibility = (serverHostConfig) => {
  const showLicenseKeyButton =
    !serverHostConfig.managed ||
    (serverHostConfig.managed &&
      serverHostConfig.allowUserAPIKey &&
      serverHostConfig.requireLicenseKey);
  return {
    showAPIKeysButton:
      !serverHostConfig.managed ||
      (serverHostConfig.managed && serverHostConfig.allowUserAPIKey),
    showLicenseKeyButton,
  };
};
