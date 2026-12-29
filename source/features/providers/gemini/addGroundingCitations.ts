function getHostname(domainOrURL: string) {
  if (domainOrURL) {
    try {
      return new URL(domainOrURL.includes("://") ? domainOrURL : `https://${domainOrURL}`).hostname;
    } catch {
      return;
    }
  }
}

export const addGroundingCitations = ({
  groundingMetadata,
  textContent = "",
}: {
  groundingMetadata: any;
  textContent?: string;
}) => {
  try {
    if (!groundingMetadata || typeof groundingMetadata != "object") return null;
    const groundingSupports = Array.isArray(groundingMetadata.groundingSupports)
      ? groundingMetadata.groundingSupports
      : [];
    if (!groundingSupports.length) return null;
    const groundingChunks = Array.isArray(groundingMetadata.groundingChunks)
      ? groundingMetadata.groundingChunks
      : [];
    return groundingSupports.map((originalAnnotation: any) => {
      const indicesMatchText =
        textContent.substring(
          originalAnnotation.segment?.startIndex || 0,
          originalAnnotation.segment?.endIndex || 0,
        ) === originalAnnotation.segment?.text;
      const startIndex = indicesMatchText
        ? originalAnnotation.segment?.startIndex || 0
        : textContent.indexOf(originalAnnotation.segment?.text);
      const endIndex = indicesMatchText
        ? originalAnnotation.segment?.endIndex || 0
        : startIndex + originalAnnotation.segment?.text.length;
      return {
        type: "tm_web_search_source",
        apiType: "gemini",
        startIndex,
        endIndex,
        sources: originalAnnotation.groundingChunkIndices.map((groundingChunkIndice: any) => ({
          url: groundingChunks[groundingChunkIndice]?.web?.uri || "",
          title: groundingChunks[groundingChunkIndice]?.web?.title || "",
          faviconDomain:
            getHostname(groundingChunks[groundingChunkIndice]?.web?.title) ||
            groundingChunks[groundingChunkIndice]?.web?.uri,
        })),
        originalAnnotation,
      };
    });
  } catch (error) {
    console.error(error);
  }
};
