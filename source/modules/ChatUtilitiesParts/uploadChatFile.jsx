import "../ChatUtilities.jsx";
import { fetchSyncEndpoint } from "../Toolbox.jsx";
import JsCookieJsCookie from "js-cookie";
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
  let value =
    JsCookieJsCookie.get("typingmindcloud_token") ||
    JsCookieJsCookie.get("org_token");
  if (!value)
    return {
      error: "not_authenticated",
      errorMessage:
        "Cloud Sync account not found. Please log in and try again.",
    };
  try {
    let options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(value
          ? {
              Authorization: `Bearer ${value}`,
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
      ? await fetch(uploadEndpoint, options)
      : await fetchSyncEndpoint({
          path: "/api/sync-v2/blobs",
          init: options,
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
    let value2;
    try {
      value2 = await fetchResult.clone().json();
    } catch (error) {
      console.error("Failed to check error msg:", error);
    }
    if (value2?.userMessage)
      return {
        error: value2?.error,
        errorMessage: value2?.userMessage,
      };
    try {
      let text = await fetchResult.clone().text();
      console.error("Failed to get pre-signed URL. Response text: ", text);
    } catch (error) {
      console.error("Could not get error text", error);
    }
    throw Error(`Failed to get pre-signed URL (Status: ${fetchResult.status})`);
  }
  let { putUrl, url, fields, blobURL, blobID, blobKey } =
    await fetchResult.json();
  return await new Promise((resolve, reject) => {
    let xMLHttpRequest = new XMLHttpRequest();
    xMLHttpRequest.upload.addEventListener("progress", (event) => {
      event.lengthComputable &&
        onProgress &&
        onProgress(event.loaded / event.total);
    });
    xMLHttpRequest.addEventListener("load", async () => {
      if (xMLHttpRequest.status >= 200 && xMLHttpRequest.status < 300)
        resolve({
          blobURL,
          blobID,
          blobKey,
        });
      else {
        let responseText = xMLHttpRequest.responseText,
          text = "Upload failed";
        try {
          let element = new DOMParser().parseFromString(
              responseText,
              "text/xml",
            ),
            textContent = element.querySelector("Code")?.textContent,
            textContent2 = element.querySelector("Message")?.textContent;
          if (textContent && textContent2)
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
      let formData = new FormData();
      Object.entries(fields).forEach(([value2, value3]) => {
        formData.append(value2, value3);
      });
      formData.append("file", file);
      xMLHttpRequest.open("POST", url);
      xMLHttpRequest.send(formData);
    }
  });
}
