import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { uploadChatFile } from "../../attachments/attachmentUploads.js";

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
