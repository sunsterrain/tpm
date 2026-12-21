export let loadJSZip = async () => (await import("jszip")).default;
export let readZipEntryAsString = async (value2, value3) => {
  try {
    let value4 = new (await loadJSZip())(),
      value5 = await value4.loadAsync(value2);
    return await value5.file(value3).async("string");
  } catch (error) {
    console.error("Error reading file from zip:", error);
    throw Error(`Could not read the file: ${value3}`);
  }
};
export let loadExportArchive = async (value2, callback) => {
  let value3 = new (await loadJSZip())();
  try {
    let files = (await value3.loadAsync(value2)).files,
      options = {};
    if (files["metadata.json"])
      try {
        let json = await files["metadata.json"].async("string");
        options = JSON.parse(json);
      } catch (error) {
        console.warn("Could not parse metadata file:", error);
      }
    for (let key in files) {
      let file = files[key];
      if (!file.dir && "metadata.json" !== key && callback) {
        let value4 = await file.async("blob"),
          option = options[key] || {},
          type =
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
            "application/octet-stream",
          lastModified =
            option.lastModified ||
            (file.date ? file.date.getTime() : Date.now()),
          file2 = new File([value4], key, {
            type: type,
            lastModified: lastModified,
          });
        await callback(key, file2);
      }
    }
  } catch (error) {
    console.error("Error scanning zip file:", error);
    throw Error("Could not scan the zip file");
  }
};
