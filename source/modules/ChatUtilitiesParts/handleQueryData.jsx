import { tryParseJson } from "../ChatUtilities.jsx";
export const handleQueryData = ({ query, data }) => {
  const tryParseJsonResult = tryParseJson(
    data.match(/<KB_QUERY_RESULT>([\s\S]*?)<\/KB_QUERY_RESULT>/)?.[1],
  );
  const sources = tryParseJsonResult?.sources || [];
  return sources?.length
    ? {
        data: {
          title: `"${query}"`,
          cards: sources.map((source) => ({
            id: source.documentID,
            title: source.sourceSummary?.title || source.documentName,
            description:
              source.sourceSummary?.description ||
              `${source.sourceName} - ${source.sourceType}`,
            icon: source.sourceSummary?.icon,
            image: source.sourceSummary?.image,
            link: source.sourceSummary?.link,
          })),
        },
        type: "cards",
      }
    : {
        type: "hidden",
      };
};
