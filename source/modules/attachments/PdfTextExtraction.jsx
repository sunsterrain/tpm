let value;
async function extractPdfText(value2) {
  let value3;
  try {
    let value4 = await (!value &&
        (value = (async () => {
          let value5 = await import("pdfjs-dist");
          {
            let { default: default2 } = await import("../PdfWorker.js");
            value5.GlobalWorkerOptions.workerSrc = default2;
          }
          return value5;
        })().catch((error) => {
          value = undefined;
          throw error;
        })),
      value),
      buffer = await value2.arrayBuffer();
    value3 = value4.getDocument({
      data: buffer,
      cMapUrl: "/lib/pdfjs/cmaps/",
      cMapPacked: true,
      enableXfa: true,
      useSystemFonts: true,
    });
    let promise = await value3.promise,
      text = "",
      value6 = null;
    try {
      if ("u" > typeof document) {
        let value5 = await promise.getPage(1),
          value7 = value5.getViewport({
            scale: 1,
          }),
          value8 = Math.min(50 / value7.height, 1),
          value9 = value5.getViewport({
            scale: value8,
          }),
          element = document.createElement("canvas"),
          context = element.getContext("2d");
        element.height = value9.height;
        element.width = value9.width;
        await value5.render({
          canvasContext: context,
          viewport: value9,
        }).promise;
        value6 = element.toDataURL("image/png");
      }
    } catch (error) {
      console.error("Error generating PDF thumbnail:", error);
    }
    for (let index = 1; index <= promise.numPages; index++) {
      let node = await promise.getPage(index),
        value5 = await node.getTextContent(),
        text2 = "";
      try {
        for (let index2 = 0; index2 < value5.items.length; index2++) {
          let value7 = value5.items[index2],
            value8 = value5.items[index2 + 1];
          text2 += value7.str;
          if (value8) {
            let value9 = value7.transform[5],
              value10 = value8.transform[5],
              value11 = value7.transform[4],
              value12 = value8.transform[4],
              value13 = value7.transform[3],
              width = value7.width || 0,
              value14 = Math.abs(value9 - value10),
              amount = value12 - (value11 + width);
            if (value14 > 0.5 * value13)
              value14 > 1.5 * value13 ? (text2 += "\n\n") : (text2 += "\n");
            else if (amount > 0.3 * value13) {
              let amount2 = 0.5 * value13,
                number = Math.round(amount / amount2),
                value15 = Math.min(number, 20);
              text2 += " ".repeat(value15);
            }
          }
        }
      } catch (error) {
        console.error("Error while processing text item: ", error);
        console.error("fall back to simple parsing");
        text2 = value5.items.map((item) => item.str).join(" ");
      }
      text += text2 + "\n";
    }
    if (text.trim().length > 0)
      return {
        state: "success",
        content: text.trim(),
        thumbnailBase64: value6,
        numPages: promise.numPages,
      };
    return {
      state: "error",
      content: text.trim(),
      thumbnailBase64: value6,
      numPages: promise.numPages,
    };
  } catch (error) {
    console.error("Error while parsing PDF to text: ", error);
    return {
      state: "error",
      content: "",
      thumbnail: null,
    };
  } finally {
    try {
      await value3?.destroy();
    } catch (error) {
      console.error("Error while cleaning up PDF:", error);
    }
  }
}
export { extractPdfText };
