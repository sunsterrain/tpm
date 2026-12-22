export const handleGroundingMetadataTextContent = ({
  groundingMetadata,
  textContent = "",
}) => {
  try {
    if (!groundingMetadata || typeof groundingMetadata != "object") return null;
    let items = Array.isArray(groundingMetadata.groundingSupports)
      ? groundingMetadata.groundingSupports
      : [];
    if (!items.length) return null;
    let groundingChunks = Array.isArray(groundingMetadata.groundingChunks)
      ? groundingMetadata.groundingChunks
      : [];
    return items.map((item) => {
      let matches =
          textContent.substring(
            item.segment?.startIndex || 0,
            item.segment?.endIndex || 0,
          ) === item.segment?.text,
        startIndex = matches
          ? item.segment?.startIndex || 0
          : textContent.indexOf(item.segment?.text),
        endIndex = matches
          ? item.segment?.endIndex || 0
          : startIndex + item.segment?.text.length;
      return {
        type: "tm_web_search_source",
        apiType: "gemini",
        startIndex: startIndex,
        endIndex: endIndex,
        sources: item.groundingChunkIndices.map((groundingChunkIndice) => ({
          url: groundingChunks[groundingChunkIndice]?.web?.uri || "",
          title: groundingChunks[groundingChunkIndice]?.web?.title || "",
          faviconDomain:
            ((value) => {
              if (value)
                try {
                  return new URL(
                    value.includes("://") ? value : `https://${value}`,
                  ).hostname;
                } catch {
                  return;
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
