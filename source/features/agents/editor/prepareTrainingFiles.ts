import type { ContentPart, Translate } from "../../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { saveBlob } from "../../../services/storage/ChatStorage.ts";

export async function prepareTrainingFiles({
  _,
  getAgentData,
}: {
  _: Translate;
  getAgentData: () => Record<string, any>;
}) {
  const agentData = getAgentData();
  const memoryBlobURLs: any[] = [];
  agentData.trainingFiles = await Promise.all(
    (agentData.trainingFiles || []).map(async (trainingFile: ContentPart) => {
      let blob;
      const memoryBlobURL = trainingFile.metadata?.memoryBlobURL;
      if (!memoryBlobURL) return trainingFile;
      const localBlobID = trainingFile.metadata?.localBlobID || trainingFile.id || uuidv4();
      const name =
        trainingFile.metadata?.name ||
        _({
          id: "-K1Lj4" /* Unknown file */,
        });
      if (!memoryBlobURL.startsWith("blob:"))
        throw {
          userMessage: _({
            id: "Tibn1I" /* The training file "{fileName}" is no longer available or invalid. Please remove it and upl... */,
            values: {
              fileName: name,
            },
          }),
        };
      try {
        const response = await fetch(memoryBlobURL);
        blob = await response.blob();
      } catch (error) {
        console.error("Failed to load memory blob:", error);
      }
      if (!blob || (trainingFile.metadata?.size! > 0 && blob.size === 0))
        throw {
          userMessage: _({
            id: "Tibn1I" /* The training file "{fileName}" is no longer available or invalid. Please remove it and upl... */,
            values: {
              fileName: name,
            },
          }),
        };
      await saveBlob({
        id: localBlobID,
        blob,
      });
      memoryBlobURLs.push(memoryBlobURL);
      return {
        ...trainingFile,
        metadata: {
          ...trainingFile.metadata,
          localBlobID,
          memoryBlobURL: undefined,
        },
      };
    }),
  );
  return {
    payload: agentData,
    memoryBlobURLs,
  };
}
