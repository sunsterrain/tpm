import Cookies from "js-cookie";
import { fetchSyncEndpoint } from "../plugins/Toolbox.js";
import { cloneValue } from "../../shared/utils/data.js";
import { v4 as uuidv4 } from "uuid";
import { dataUrlToFile } from "./AttachmentContentBuilders.js";
import { saveBlob, getBlob } from "../../services/storage/ChatStorage.jsx";
import { fetchPresignedBlob } from "./PresignedResourceFetch.js";

export async function uploadChatFile({
  file,
  onProgress = () => {},
  chatID,
  saveToUser = true,
  uploadEndpoint,
  temporary,
  isPublic = false,
  signal,
}) {
  let fetchResult;
  if (!file) throw Error("File is required");
  if (!file.size)
    return {
      error: "empty_file",
      errorMessage: `File "${file.name}" is empty (zero bytes). Please select a valid file.`,
    };
  const cloudToken =
    Cookies.get("typingmindcloud_token") || Cookies.get("org_token");
  if (!cloudToken)
    return {
      error: "not_authenticated",
      errorMessage:
        "Cloud Sync account not found. Please log in and try again.",
    };
  try {
    const init = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cloudToken
          ? {
              Authorization: `Bearer ${cloudToken}`,
            }
          : {}),
      },
      body: JSON.stringify({
        filename: file.name || "unnamed-file",
        contentType: file.type,
        size: file.size,
        chatID,
        saveToUser,
        temporary,
        public: isPublic,
      }),
      signal,
    };
    fetchResult = uploadEndpoint
      ? await fetch(uploadEndpoint, init)
      : await fetchSyncEndpoint({
          path: "/api/sync-v2/blobs",
          init,
        });
  } catch (error) {
    if (error instanceof TypeError)
      return {
        error: "network_error",
        errorMessage:
          "Network error. Please check your internet connection and try again.",
      };
    throw error;
  }
  if (!fetchResult.ok) {
    let responseData;
    try {
      responseData = await fetchResult.clone().json();
    } catch (error) {
      console.error("Failed to check error msg:", error);
    }
    if (responseData?.userMessage)
      return {
        error: responseData?.error,
        errorMessage: responseData?.userMessage,
      };
    try {
      const text = await fetchResult.clone().text();
      console.error("Failed to get pre-signed URL. Response text: ", text);
    } catch (error) {
      console.error("Could not get error text", error);
    }
    throw Error(`Failed to get pre-signed URL (Status: ${fetchResult.status})`);
  }
  const { putUrl, url, fields, blobURL, blobID, blobKey } =
    await fetchResult.json();
  return await new Promise((resolve, reject) => {
    const xMLHttpRequest = new XMLHttpRequest();
    xMLHttpRequest.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(event.loaded / event.total);
      }
    });
    xMLHttpRequest.addEventListener("load", async () => {
      if (xMLHttpRequest.status >= 200 && xMLHttpRequest.status < 300)
        resolve({
          blobURL,
          blobID,
          blobKey,
        });
      else {
        const responseText = xMLHttpRequest.responseText;
        let text = "Upload failed";
        try {
          const fromString = new DOMParser().parseFromString(
            responseText,
            "text/xml",
          );
          const textContent = fromString.querySelector("Code")?.textContent;
          const textContent2 = fromString.querySelector("Message")?.textContent;
          if (textContent && textContent2) {
            switch (textContent) {
              case "EntityTooLarge":
                text = "File size exceeds the maximum limit";
                break;
              case "InvalidAccessKeyId":
                text = "Server configuration error: Invalid AWS credentials";
                break;
              case "SignatureDoesNotMatch":
                text = "Server configuration error: Invalid AWS signature";
                break;
              case "AccessDenied":
                text = "Access denied to upload location";
                break;
              case "InvalidArgument":
                text = "Invalid file or upload parameters";
                break;
              case "NoSuchBucket":
                text = "Server configuration error: S3 bucket not found";
                break;
              default:
                text = `Upload failed: ${textContent} - ${textContent2}`;
            }
          }
        } catch (error) {
          text = `Upload failed (${xMLHttpRequest.status}): ${responseText.substring(0, 200)}`;
        }
        reject(Error(text));
      }
    });
    xMLHttpRequest.addEventListener("error", () => {
      reject(Error("Network error during upload"));
    });
    xMLHttpRequest.addEventListener("abort", () => {
      reject(Error("Upload aborted"));
    });
    signal?.addEventListener("abort", () => xMLHttpRequest.abort());
    if (putUrl) {
      xMLHttpRequest.open("PUT", putUrl);
      xMLHttpRequest.setRequestHeader("Content-Type", file.type);
      xMLHttpRequest.send(file);
    } else {
      const formData = new FormData();
      Object.entries(fields).forEach(([key, field]) => {
        formData.append(key, field);
      });
      formData.append("file", file);
      xMLHttpRequest.open("POST", url);
      xMLHttpRequest.send(formData);
    }
  });
}

export const uploadAttachment = async (
  trainingFile,
  { shouldUpload, uploadEndpoint } = {},
) => {
  if (!trainingFile) return null;
  const cloneValueResult = cloneValue(trainingFile);
  cloneValueResult.id = uuidv4();
  try {
    if (trainingFile?.metadata?.base64) {
      const dataUrlToFileResult = dataUrlToFile(
        trainingFile.metadata.base64,
        trainingFile.metadata.name,
      );
      const blob = new Blob([dataUrlToFileResult], {
        type: trainingFile.metadata.type,
      });
      await saveBlob({
        id: cloneValueResult.id,
        blob,
      });
      cloneValueResult.metadata.localBlobID = cloneValueResult.id;
      cloneValueResult.metadata.base64 = undefined;
    }
    if (trainingFile?.metadata?.localBlobID) {
      const blob = await getBlob(trainingFile.metadata.localBlobID);
      if (!blob) return null;
      await saveBlob({
        id: cloneValueResult.id,
        blob,
      });
      cloneValueResult.metadata = {
        ...(cloneValueResult.metadata || {}),
        localBlobID: cloneValueResult.id,
      };
      cloneValueResult.sync = null;
    }
    if (trainingFile?.sync?.url) {
      const presignedBlob = await fetchPresignedBlob(trainingFile.sync.url);
      if (!presignedBlob) return null;
      const uuidv4Result = uuidv4();
      await saveBlob({
        id: uuidv4Result,
        blob: presignedBlob,
      });
      cloneValueResult.metadata = {
        ...(cloneValueResult.metadata || {}),
        localBlobID: uuidv4Result,
      };
      cloneValueResult.sync = null;
    }
    if (shouldUpload) {
      const blob = await getBlob(cloneValueResult.metadata.localBlobID);
      const file = new File(
        [blob],
        cloneValueResult.metadata?.name ||
          `file_${cloneValueResult.metadata.localBlobID}`,
        {
          type: blob.type,
        },
      );
      const { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file,
        uploadEndpoint,
      });
      if (error) {
        console.error(
          "Failed to upload cloned attachment",
          errorMessage,
          error,
        );
        throw Error("Failed to upload cloned attachment: " + errorMessage);
      }
      cloneValueResult.metadata.localBlobID = undefined;
      cloneValueResult.sync = {
        blobID,
        at: new Date(),
        url: blobURL,
      };
    }
    return cloneValueResult;
  } catch (error) {
    console.error(
      "Failed to clone training file attachment",
      error,
      trainingFile,
    );
    throw error;
  }
};

const flattenToolResultContent = (content) =>
  Array.isArray(content)
    ? content.flatMap((item) =>
        item?.type === "tool_result"
          ? flattenToolResultContent(item.content)
          : item?.type === "tm_blob_file" && item.metadata?.fileFormat === "pdf"
            ? [item]
            : [],
      )
    : [];

export const summarizeAttachmentSizes = (items) => {
  let totalSizeInMB = 0;
  let totalSizeInPages = 0;
  for (const item of items) {
    for (const contentPart of flattenToolResultContent(item.content)) {
      totalSizeInMB += (contentPart.metadata?.size || 0) / 1048576;
      totalSizeInPages += contentPart.metadata?.numPages || 0;
    }
  }
  return {
    totalSizeInMB,
    totalSizeInPages,
  };
};

export const exceedsStorageAllowance = ({
  totalUsageBytes,
  limitUsageBytes,
} = {}) => totalUsageBytes / limitUsageBytes > 1.1;
