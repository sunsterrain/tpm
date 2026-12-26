/** Load the name and logo of a self-hosted copy of the app. */
export const loadHostConfig = async ({ hostConfig, setHostConfig }) => {
  if (!hostConfig.hosted && !hostConfig.firstParty) {
    try {
      const response = await fetch("/config.json");
      const loadedConfig = await response.json();
      setHostConfig({
        hosted: loadedConfig.hosted,
        brand: loadedConfig.brand,
        tagline: loadedConfig.tagline,
        logoURL: loadedConfig.logoURL,
      });
    } catch (error) {
      console.error(error);
    }
  }
};
