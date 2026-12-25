export const handleGroundingMetadataTextContent = ({
  groundingMetadata,
  textContent = "",
}) => {
  try {
    if (!groundingMetadata || typeof groundingMetadata != "object") return null;
    const items = Array.isArray(groundingMetadata.groundingSupports)
      ? groundingMetadata.groundingSupports
      : [];
    if (!items.length) return null;
    const groundingChunks = Array.isArray(groundingMetadata.groundingChunks)
      ? groundingMetadata.groundingChunks
      : [];
    return items.map((item) => {
      const matches =
        textContent.substring(
          item.segment?.startIndex || 0,
          item.segment?.endIndex || 0,
        ) === item.segment?.text;
      const startIndex = matches
        ? item.segment?.startIndex || 0
        : textContent.indexOf(item.segment?.text);
      const endIndex = matches
        ? item.segment?.endIndex || 0
        : startIndex + item.segment?.text.length;
      return {
        type: "tm_web_search_source",
        apiType: "gemini",
        startIndex,
        endIndex,
        sources: item.groundingChunkIndices.map((groundingChunkIndice) => ({
          url: groundingChunks[groundingChunkIndice]?.web?.uri || "",
          title: groundingChunks[groundingChunkIndice]?.web?.title || "",
          faviconDomain:
            ((domainOrURL) => {
              if (domainOrURL) {
                try {
                  return new URL(
                    domainOrURL.includes("://")
                      ? domainOrURL
                      : `https://${domainOrURL}`,
                  ).hostname;
                } catch {
                  return;
                }
              }
            })(groundingChunks[groundingChunkIndice]?.web?.title) ||
            groundingChunks[groundingChunkIndice]?.web?.uri,
        })),
        originalAnnotation: item,
      };
    });
  } catch (error) {
    console.error(error);
  }
};
