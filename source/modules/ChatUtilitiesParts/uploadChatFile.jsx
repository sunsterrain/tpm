import "../ChatUtilities.jsx";
import { handlePathInit2 } from "../Toolbox.jsx";
import JsCookieJsCookie from "js-cookie";
export async function uploadChatFile({
  file,
  onProgress = () => {},
  chatID,
  saveToUser = !0,
  uploadEndpoint,
  temporary,
  isPublic = !1,
  signal,
}) {
  let s;
  if (!file) throw Error("File is required");
  if (!file.size)
    return {
      error: "empty_file",
      errorMessage: `File "${file.name}" is empty (zero bytes). Please select a valid file.`,
    };
  let u =
    JsCookieJsCookie.get("typingmindcloud_token") ||
    JsCookieJsCookie.get("org_token");
  if (!u)
    return {
      error: "not_authenticated",
      errorMessage:
        "Cloud Sync account not found. Please log in and try again.",
    };
  try {
    let t = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(u
          ? {
              Authorization: `Bearer ${u}`,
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
    s = uploadEndpoint
      ? await fetch(uploadEndpoint, t)
      : await handlePathInit2({
          path: "/api/sync-v2/blobs",
          init: t,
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
  if (!s.ok) {
    let e;
    try {
      e = await s.clone().json();
    } catch (error) {
      console.error("Failed to check error msg:", error);
    }
    if (e?.userMessage)
      return {
        error: e?.error,
        errorMessage: e?.userMessage,
      };
    try {
      let e = await s.clone().text();
      console.error("Failed to get pre-signed URL. Response text: ", e);
    } catch (error) {
      console.error("Could not get error text", error);
    }
    throw Error(`Failed to get pre-signed URL (Status: ${s.status})`);
  }
  let { putUrl, url, fields, blobURL, blobID, blobKey } = await s.json();
  return await new Promise((r, o) => {
    let a = new XMLHttpRequest();
    a.upload.addEventListener("progress", (e) => {
      e.lengthComputable && onProgress && onProgress(e.loaded / e.total);
    });
    a.addEventListener("load", async () => {
      if (a.status >= 200 && a.status < 300)
        r({
          blobURL,
          blobID,
          blobKey,
        });
      else {
        let responseText = a.responseText,
          t = "Upload failed";
        try {
          let r = new DOMParser().parseFromString(responseText, "text/xml"),
            o = r.querySelector("Code")?.textContent,
            a = r.querySelector("Message")?.textContent;
          if (o && a)
            switch (o) {
              case "EntityTooLarge":
                t = "File size exceeds the maximum limit";
                break;
              case "InvalidAccessKeyId":
                t = "Server configuration error: Invalid AWS credentials";
                break;
              case "SignatureDoesNotMatch":
                t = "Server configuration error: Invalid AWS signature";
                break;
              case "AccessDenied":
                t = "Access denied to upload location";
                break;
              case "InvalidArgument":
                t = "Invalid file or upload parameters";
                break;
              case "NoSuchBucket":
                t = "Server configuration error: S3 bucket not found";
                break;
              default:
                t = `Upload failed: ${o} - ${a}`;
            }
        } catch (error) {
          t = `Upload failed (${a.status}): ${responseText.substring(0, 200)}`;
        }
        o(Error(t));
      }
    });
    a.addEventListener("error", () => {
      o(Error("Network error during upload"));
    });
    a.addEventListener("abort", () => {
      o(Error("Upload aborted"));
    });
    signal?.addEventListener("abort", () => a.abort());
    if (putUrl) {
      a.open("PUT", putUrl);
      a.setRequestHeader("Content-Type", file.type);
      a.send(file);
    } else {
      let formData = new FormData();
      Object.entries(fields).forEach(([e, r]) => {
        formData.append(e, r);
      });
      formData.append("file", file);
      a.open("POST", url);
      a.send(formData);
    }
  });
}
