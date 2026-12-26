const MIME_TYPES_BY_EXTENSION: Record<string, string> = {
  md: "text/markdown",
  py: "text/x-python",
  txt: "text/plain",
  json: "application/json",
  yaml: "application/yaml",
  yml: "application/yaml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  xml: "text/xml",
  html: "text/html",
  htm: "text/html",
  css: "text/css",
  js: "application/javascript",
  ts: "application/typescript",
  sh: "application/x-shellscript",
};

export const getMimeTypeForPath = (filePath?: string | null): string =>
  MIME_TYPES_BY_EXTENSION[
    String(filePath || "")
      .toLowerCase()
      .split(".")
      .pop()!
  ] || "application/octet-stream";

export const loadJSZip = async () => (await import("jszip")).default;
export const readZipEntryAsString = async (
  attachmentsFile: Blob,
  chunk: string,
): Promise<string> => {
  try {
    const archive = new (await loadJSZip())();
    const zipArchive = await archive.loadAsync(attachmentsFile);
    return await zipArchive.file(chunk)!.async("string");
  } catch (error) {
    console.error("Error reading file from zip:", error);
    throw Error(`Could not read the file: ${chunk}`);
  }
};

export const loadExportArchive = async (
  attachmentsFile: Blob,
  onFileExtracted?: (path: string, file: File) => unknown,
) => {
  const archive = new (await loadJSZip())();
  try {
    const files = (await archive.loadAsync(attachmentsFile)).files;
    let metadata: Record<string, { type?: string; lastModified?: number }> = {};
    if (files["metadata.json"]) {
      try {
        const json = await files["metadata.json"].async("string");
        metadata = JSON.parse(json);
      } catch (error) {
        console.warn("Could not parse metadata file:", error);
      }
    }
    for (const key in files) {
      const file = files[key];
      if (!file.dir && key !== "metadata.json" && onFileExtracted) {
        const fileBlob = await file.async("blob");
        const option = metadata[key] || {};
        const type =
          option.type ||
          (
            {
              txt: "text/plain",
              html: "text/html",
              css: "text/css",
              js: "application/javascript",
              json: "application/json",
              xml: "text/xml",
              csv: "text/csv",
              jpg: "image/jpeg",
              jpeg: "image/jpeg",
              png: "image/png",
              gif: "image/gif",
              webp: "image/webp",
              svg: "image/svg+xml",
              pdf: "application/pdf",
              doc: "application/msword",
              docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
              mp3: "audio/mpeg",
              mp4: "video/mp4",
              webm: "video/webm",
              zip: "application/zip",
              tar: "application/x-tar",
              gz: "application/gzip",
            } as Record<string, string>
          )[key.split(".").pop()!.toLowerCase()] ||
          "application/octet-stream";
        const lastModified = option.lastModified || (file.date ? file.date.getTime() : Date.now());
        const extractedFile = new File([fileBlob], key, {
          type,
          lastModified,
        });
        await onFileExtracted(key, extractedFile);
      }
    }
  } catch (error) {
    console.error("Error scanning zip file:", error);
    throw Error("Could not scan the zip file");
  }
};

export const createTextFile = ({
  text,
  filename,
  type,
}: {
  text: any;
  filename: string;
  type?: string;
}) =>
  new File(
    [
      new Blob([text], {
        type,
      }),
    ],
    filename,
    {
      type,
    },
  );

export function createImageThumbnail(blob: Blob, maxWidth = 350, maxHeight = 350, quality = 0.8) {
  return new Promise((resolve) => {
    const canvasElement = document.createElement("canvas");
    const context = canvasElement.getContext("2d");
    const image = new Image();
    image.onload = () => {
      let { width, height } = image;
      if (width > height) {
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
      } else if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }
      canvasElement.width = width;
      canvasElement.height = height;
      context!.drawImage(image, 0, 0, width, height);
      canvasElement.toBlob(resolve, blob.type, quality);
    };
    image.src = URL.createObjectURL(blob);
  });
}
