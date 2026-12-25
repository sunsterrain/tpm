export const loadJSZip = async () => (await import("jszip")).default;
export const readZipEntryAsString = async (attachmentsFile, chunk) => {
  try {
    const jSZip = new (await loadJSZip())();
    const zipArchive = await jSZip.loadAsync(attachmentsFile);
    return await zipArchive.file(chunk).async("string");
  } catch (error) {
    console.error("Error reading file from zip:", error);
    throw Error(`Could not read the file: ${chunk}`);
  }
};
export const loadExportArchive = async (attachmentsFile, onFileExtracted) => {
  const jSZip = new (await loadJSZip())();
  try {
    const files = (await jSZip.loadAsync(attachmentsFile)).files;
    let options = {};
    if (files["metadata.json"]) {
      try {
        const json = await files["metadata.json"].async("string");
        options = JSON.parse(json);
      } catch (error) {
        console.warn("Could not parse metadata file:", error);
      }
    }
    for (const key in files) {
      const file = files[key];
      if (!file.dir && key !== "metadata.json" && onFileExtracted) {
        const fileBlob = await file.async("blob");
        const option = options[key] || {};
        const type =
          option.type ||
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
          }[key.split(".").pop().toLowerCase()] ||
          "application/octet-stream";
        const lastModified =
          option.lastModified || (file.date ? file.date.getTime() : Date.now());
        const file2 = new File([fileBlob], key, {
          type,
          lastModified,
        });
        await onFileExtracted(key, file2);
      }
    }
  } catch (error) {
    console.error("Error scanning zip file:", error);
    throw Error("Could not scan the zip file");
  }
};
