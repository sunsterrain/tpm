import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { saveBlob } from "../../ChatStorage.jsx";
export async function agentEditorHandler({ _, callback }) {
  let callbackResult = callback(),
    items = [];
  callbackResult.trainingFiles = await Promise.all(
    (callbackResult.trainingFiles || []).map(async (item) => {
      let value,
        memoryBlobURL = item.metadata?.memoryBlobURL;
      if (!memoryBlobURL) return item;
      let localBlobID = item.metadata?.localBlobID || item.id || uuidv4(),
        name =
          item.metadata?.name ||
          _({
            id: "-K1Lj4",
          });
      if (!memoryBlobURL.startsWith("blob:"))
        throw {
          userMessage: _({
            id: "Tibn1I",
            values: {
              fileName: name,
            },
          }),
        };
      try {
        let response = await fetch(memoryBlobURL);
        value = await response.blob();
      } catch (error) {
        console.error("Failed to load memory blob:", error);
      }
      if (!value || (item.metadata?.size > 0 && value.size === 0))
        throw {
          userMessage: _({
            id: "Tibn1I",
            values: {
              fileName: name,
            },
          }),
        };
      await saveBlob({
        id: localBlobID,
        blob: value,
      });
      items.push(memoryBlobURL);
      return {
        ...item,
        metadata: {
          ...item.metadata,
          localBlobID: localBlobID,
          memoryBlobURL: undefined,
        },
      };
    }),
  );
  return {
    payload: callbackResult,
    memoryBlobURLs: items,
  };
}
