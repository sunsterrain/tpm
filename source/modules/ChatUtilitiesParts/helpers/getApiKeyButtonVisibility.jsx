export let getApiKeyButtonVisibility = (value2) => {
  let isMissing =
    !value2.managed ||
    (value2.managed && value2.allowUserAPIKey && value2.requireLicenseKey);
  return {
    showAPIKeysButton:
      !value2.managed || (value2.managed && value2.allowUserAPIKey),
    showLicenseKeyButton: isMissing,
  };
};
