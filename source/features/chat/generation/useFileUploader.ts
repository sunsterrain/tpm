import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { uploadChatFile } from "../../attachments/attachmentUploads.ts";

export const useFileUploader = () => {
  const chatRuntimeContext = useChatRuntimeContext();
  return {
    uploadFileToCurrentUserStorage: async ({
      file,
      temporary = false,
      isPublic = false,
    }: {
      file: File;
      temporary?: boolean;
      isPublic?: boolean;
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
