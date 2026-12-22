import "../ModelResponse.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { uploadChatFile } from "../ChatUtilitiesParts/uploadChatFile.jsx";
export const useFileUploader = () => {
  const chatRuntimeContext = useChatRuntimeContext();
  return {
    uploadFileToCurrentUserStorage: async ({
      file,
      temporary = false,
      isPublic = false,
    }) => {
      let uploadEndpoint;
      if (chatRuntimeContext.isAdminPanel && !temporary) {
        uploadEndpoint = "/api/hosted/blobs";
      }
      const { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file,
        uploadEndpoint,
        temporary,
        isPublic,
      });
      return {
        blobURL,
        errorMessage,
        error,
        blobID,
      };
    },
  };
};
