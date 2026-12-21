export const handleGroundingMetadataTextContent = ({
  groundingMetadata,
  textContent = "",
}) => {
  try {
    if (!groundingMetadata || "object" != typeof groundingMetadata) return null;
    let l = Array.isArray(groundingMetadata.groundingSupports)
      ? groundingMetadata.groundingSupports
      : [];
    if (!l.length) return null;
    let u = Array.isArray(groundingMetadata.groundingChunks)
      ? groundingMetadata.groundingChunks
      : [];
    return l.map((o) => {
      let l =
          textContent.substring(
            o.segment?.startIndex || 0,
            o.segment?.endIndex || 0,
          ) === o.segment?.text,
        c = l
          ? o.segment?.startIndex || 0
          : textContent.indexOf(o.segment?.text),
        d = l ? o.segment?.endIndex || 0 : c + o.segment?.text.length;
      return {
        type: "tm_web_search_source",
        apiType: "gemini",
        startIndex: c,
        endIndex: d,
        sources: o.groundingChunkIndices.map((o) => ({
          url: u[o]?.web?.uri || "",
          title: u[o]?.web?.title || "",
          faviconDomain:
            ((o) => {
              if (o)
                try {
                  return new URL(o.includes("://") ? o : `https://${o}`)
                    .hostname;
                } catch {
                  return;
                }
            })(u[o]?.web?.title) || u[o]?.web?.uri,
        })),
        originalAnnotation: o,
      };
    });
  } catch (error) {
    console.error(error);
  }
};
