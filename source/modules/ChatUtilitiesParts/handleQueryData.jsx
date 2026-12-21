import { tryParseJson } from "../ChatUtilities.jsx";
export const handleQueryData = ({ query, data }) => {
  let r = tryParseJson(
      data.match(/<KB_QUERY_RESULT>([\s\S]*?)<\/KB_QUERY_RESULT>/)?.[1],
    ),
    o = r?.sources || [];
  return o?.length
    ? {
        data: {
          title: `"${query}"`,
          cards: o.map((e) => ({
            id: e.documentID,
            title: e.sourceSummary?.title || e.documentName,
            description:
              e.sourceSummary?.description ||
              `${e.sourceName} - ${e.sourceType}`,
            icon: e.sourceSummary?.icon,
            image: e.sourceSummary?.image,
            link: e.sourceSummary?.link,
          })),
        },
        type: "cards",
      }
    : {
        type: "hidden",
      };
};
