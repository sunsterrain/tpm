import {
  ChatRuntimeContextApiBinding2,
  ChatUtilitiesApiBinding5,
} from "../ModelResponse.jsx";
export const useFileUploader = () => {
  let value = (0, ChatRuntimeContextApiBinding2.s)();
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
      } = await (0, ChatUtilitiesApiBinding5.uploadChatFile)({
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
