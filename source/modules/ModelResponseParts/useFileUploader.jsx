import { undefinedBinding23, undefinedBinding22 } from "../ModelResponse.jsx";
export const useFileUploader = () => {
  let value = (0, undefinedBinding23.s)();
  return {
    uploadFileToCurrentUserStorage: async ({
      file,
      temporary = !1,
      isPublic = !1,
    }) => {
      let text;
      value.isAdminPanel && !temporary && (text = "/api/hosted/blobs");
      let {
        blobURL,
        errorMessage,
        error: error2,
        blobID,
      } = await (0, undefinedBinding22.mC)({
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
