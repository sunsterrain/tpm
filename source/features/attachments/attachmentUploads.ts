import type { ContentPart } from "../../shared/types";
import Cookies from "js-cookie";
import { fetchSyncEndpoint } from "../plugins/Toolbox.ts";
import { cloneValue } from "../../shared/utils/data.ts";
import { v4 as uuidv4 } from "uuid";
import { dataUrlToFile } from "./AttachmentContentBuilders.ts";
import { saveBlob, getBlob } from "../../services/storage/ChatStorage.ts";
import { fetchPresignedBlob } from "./PresignedResourceFetch.ts";
import type { Message } from "../../shared/types";

export async function uploadChatFile({
  file,
  onProgress = () => {},
  chatID,
  saveToUser = true,
  uploadEndpoint,
  temporary,
  isPublic = false,
  signal,
}: {
  file: File;
  onProgress?: (fraction: number) => void;
  chatID?: string;
  saveToUser?: boolean;
  uploadEndpoint?: any;
  temporary?: boolean;
  isPublic?: boolean;
  signal?: AbortSignal;
}) {
  let response;
  if (!file) throw Error("File is required");
  if (!file.size)
    return {
      error: "empty_file",
      errorMessage: `File "${file.name}" is empty (zero bytes). Please select a valid file.`,
    };
  const cloudToken = Cookies.get("typingmindcloud_token") || Cookies.get("org_token");
  if (!cloudToken)
    return {
      error: "not_authenticated",
      errorMessage: "Cloud Sync account not found. Please log in and try again.",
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
    response = uploadEndpoint
      ? await fetch(uploadEndpoint, init)
      : await fetchSyncEndpoint({
          path: "/api/sync-v2/blobs",
          init,
        });
  } catch (error) {
    if (error instanceof TypeError)
      return {
        error: "network_error",
        errorMessage: "Network error. Please check your internet connection and try again.",
      };
    throw error;
  }
  if (!response.ok) {
    let responseData;
    try {
      responseData = await response.clone().json();
    } catch (error) {
      console.error("Failed to check error msg:", error);
    }
    if (responseData?.userMessage)
      return {
        error: responseData?.error,
        errorMessage: responseData?.userMessage,
      };
    try {
      const responseText = await response.clone().text();
      console.error("Failed to get pre-signed URL. Response text: ", responseText);
    } catch (error) {
      console.error("Could not get error text", error);
    }
    throw Error(`Failed to get pre-signed URL (Status: ${response.status})`);
  }
  const { putUrl, url, fields, blobURL, blobID, blobKey } = await response.json();
  return await new Promise<any>((resolve, reject) => {
    const uploadRequest = new XMLHttpRequest();
    uploadRequest.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(event.loaded / event.total);
      }
    });
    uploadRequest.addEventListener("load", async () => {
      if (uploadRequest.status >= 200 && uploadRequest.status < 300)
        resolve({
          blobURL,
          blobID,
          blobKey,
        });
      else {
        const responseText = uploadRequest.responseText;
        let errorMessage = "Upload failed";
        try {
          const fromString = new DOMParser().parseFromString(responseText, "text/xml");
          const errorCode = fromString.querySelector("Code")?.textContent;
          const errorDetail = fromString.querySelector("Message")?.textContent;
          if (errorCode && errorDetail) {
            switch (errorCode) {
              case "EntityTooLarge":
                errorMessage = "File size exceeds the maximum limit";
                break;
              case "InvalidAccessKeyId":
                errorMessage = "Server configuration error: Invalid AWS credentials";
                break;
              case "SignatureDoesNotMatch":
                errorMessage = "Server configuration error: Invalid AWS signature";
                break;
              case "AccessDenied":
                errorMessage = "Access denied to upload location";
                break;
              case "InvalidArgument":
                errorMessage = "Invalid file or upload parameters";
                break;
              case "NoSuchBucket":
                errorMessage = "Server configuration error: S3 bucket not found";
                break;
              default:
                errorMessage = `Upload failed: ${errorCode} - ${errorDetail}`;
            }
          }
        } catch (error) {
          errorMessage = `Upload failed (${uploadRequest.status}): ${responseText.substring(0, 200)}`;
        }
        reject(Error(errorMessage));
      }
    });
    uploadRequest.addEventListener("error", () => {
      reject(Error("Network error during upload"));
    });
    uploadRequest.addEventListener("abort", () => {
      reject(Error("Upload aborted"));
    });
    signal?.addEventListener("abort", () => uploadRequest.abort());
    if (putUrl) {
      uploadRequest.open("PUT", putUrl);
      uploadRequest.setRequestHeader("Content-Type", file.type);
      uploadRequest.send(file);
    } else {
      const formData = new FormData();
      Object.entries<any>(fields).forEach(([key, field]) => {
        formData.append(key, field);
      });
      formData.append("file", file);
      uploadRequest.open("POST", url);
      uploadRequest.send(formData);
    }
  });
}

export const uploadAttachment = async (
  trainingFile: ContentPart,
  {
    shouldUpload,
    uploadEndpoint,
  }: { shouldUpload?: boolean; uploadEndpoint?: () => any } = {},
) => {
  if (!trainingFile) return null;
  const clonedValue = cloneValue(trainingFile);
  clonedValue.id = uuidv4();
  try {
    if (trainingFile?.metadata?.base64) {
      const file = dataUrlToFile(trainingFile.metadata.base64, trainingFile.metadata.name);
      const blob = new Blob([file], {
        type: trainingFile.metadata.type,
      });
      await saveBlob({
        id: clonedValue.id,
        blob,
      });
      clonedValue.metadata!.localBlobID = clonedValue.id;
      clonedValue.metadata!.base64 = undefined;
    }
    if (trainingFile?.metadata?.localBlobID) {
      const blob = await getBlob(trainingFile.metadata.localBlobID);
      if (!blob) return null;
      await saveBlob({
        id: clonedValue.id,
        blob,
      });
      clonedValue.metadata = {
        ...(clonedValue.metadata || {}),
        localBlobID: clonedValue.id,
      };
      clonedValue.sync = null;
    }
    if (trainingFile?.sync?.url) {
      const presignedBlob = await fetchPresignedBlob(trainingFile.sync.url);
      if (!presignedBlob) return null;
      const attachmentID = uuidv4();
      await saveBlob({
        id: attachmentID,
        blob: presignedBlob,
      });
      clonedValue.metadata = {
        ...(clonedValue.metadata || {}),
        localBlobID: attachmentID,
      };
      clonedValue.sync = null;
    }
    if (shouldUpload) {
      const blob = (await getBlob(clonedValue.metadata!.localBlobID!)) as Blob;
      const file = new File(
        [blob],
        clonedValue.metadata?.name || `file_${clonedValue.metadata!.localBlobID}`,
        {
          type: blob.type,
        },
      );
      const { blobURL, errorMessage, error, blobID } = await uploadChatFile({
        file,
        uploadEndpoint,
      });
      if (error) {
        console.error("Failed to upload cloned attachment", errorMessage, error);
        throw Error("Failed to upload cloned attachment: " + errorMessage);
      }
      clonedValue.metadata!.localBlobID = undefined;
      clonedValue.sync = {
        blobID,
        at: new Date(),
        url: blobURL,
      };
    }
    return clonedValue;
  } catch (error) {
    console.error("Failed to clone training file attachment", error, trainingFile);
    throw error;
  }
};

const flattenToolResultContent = (content: string | ContentPart[] | null | undefined) =>
  Array.isArray(content)
    ? content.flatMap((item): any =>
        item?.type === "tool_result"
          ? flattenToolResultContent(item.content)
          : item?.type === "tm_blob_file" && item.metadata?.fileFormat === "pdf"
            ? [item]
            : [],
      )
    : [];

export const summarizeAttachmentSizes = (items: Message[]) => {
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
}: { totalUsageBytes?: number; limitUsageBytes?: number } = {}) =>
  totalUsageBytes! / limitUsageBytes! > 1.1;
