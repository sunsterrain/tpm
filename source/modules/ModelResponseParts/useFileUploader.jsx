import "../ModelResponse.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { uploadChatFile } from "../ChatUtilitiesParts/uploadChatFile.jsx";
export const useFileUploader = () => {
  let value = useChatRuntimeContext();
  return {
    uploadFileToCurrentUserStorage: async ({
      file,
      temporary = false,
      isPublic = false,
    }) => {
      let text;
      value.isAdminPanel && !temporary && (text = "/api/hosted/blobs");
      let {
        blobURL,
        errorMessage,
        error: error2,
        blobID,
      } = await uploadChatFile({
        file,
        uploadEndpoint: text,
        temporary,
        isPublic,
      });
      return {
        blobURL,
        errorMessage,
        error: error2,
        blobID,
      };
    },
  };
};
