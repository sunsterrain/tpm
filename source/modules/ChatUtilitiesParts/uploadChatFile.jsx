import "../ChatUtilities.jsx";
import { fetchSyncEndpoint } from "../Toolbox.jsx";
import Cookies from "js-cookie";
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
