let pdfJsPromise;
async function extractPdfText(blob) {
  let loadingTask;
  try {
    if (!pdfJsPromise) {
      pdfJsPromise = (async () => {
        const pdfjs = await import("pdfjs-dist");
        {
          const { default: default2 } = await import("../PdfWorker.js");
          pdfjs.GlobalWorkerOptions.workerSrc = default2;
        }
        return pdfjs;
      })().catch((error) => {
        pdfJsPromise = undefined;
        throw error;
      });
    }
    const pdfJsPromise2 = await pdfJsPromise;
    const buffer = await blob.arrayBuffer();
    loadingTask = pdfJsPromise2.getDocument({
      data: buffer,
      cMapUrl: "/lib/pdfjs/cmaps/",
      cMapPacked: true,
      enableXfa: true,
      useSystemFonts: true,
    });
    const promise = await loadingTask.promise;
    let text = "";
    let thumbnailBase64 = null;
    try {
      if (typeof document !== "undefined") {
        const page = await promise.getPage(1);
        const viewport = page.getViewport({
          scale: 1,
        });
        const scale = Math.min(50 / viewport.height, 1);
        const currentY = page.getViewport({
          scale,
        });
        const canvasElement = document.createElement("canvas");
        const context = canvasElement.getContext("2d");
        canvasElement.height = currentY.height;
        canvasElement.width = currentY.width;
        await page.render({
          canvasContext: context,
          viewport: currentY,
        }).promise;
        thumbnailBase64 = canvasElement.toDataURL("image/png");
      }
    } catch (error) {
      console.error("Error generating PDF thumbnail:", error);
    }
    for (let index = 1; index <= promise.numPages; index++) {
      const node = await promise.getPage(index);
      const textContent = await node.getTextContent();
      let strs = "";
      try {
        for (
          let textItemIndex = 0;
          textItemIndex < textContent.items.length;
          textItemIndex++
        ) {
          const textContentItem = textContent.items[textItemIndex];
          const textContentItem2 = textContent.items[textItemIndex + 1];
          strs += textContentItem.str;
          if (textContentItem2) {
            const currentY = textContentItem.transform[5];
            const nextY = textContentItem2.transform[5];
            const currentX = textContentItem.transform[4];
            const nextX = textContentItem2.transform[4];
            const fontHeight = textContentItem.transform[3];
            const width = textContentItem.width || 0;
            const verticalGap = Math.abs(currentY - nextY);
            const amount = nextX - (currentX + width);
            if (verticalGap > 0.5 * fontHeight) {
              if (verticalGap > 1.5 * fontHeight) {
                strs += "\n\n";
              } else {
                strs += "\n";
              }
            } else if (amount > 0.3 * fontHeight) {
              const spaceWidth = 0.5 * fontHeight;
              const number = Math.round(amount / spaceWidth);
              const spaceCount = Math.min(number, 20);
              strs += " ".repeat(spaceCount);
            }
          }
        }
      } catch (error) {
        console.error("Error while processing text item: ", error);
        console.error("fall back to simple parsing");
        strs = textContent.items
          .map((textContentItem) => textContentItem.str)
          .join(" ");
      }
      text += strs + "\n";
    }
    if (text.trim().length > 0)
      return {
        state: "success",
        content: text.trim(),
        thumbnailBase64,
        numPages: promise.numPages,
      };
    return {
      state: "error",
      content: text.trim(),
      thumbnailBase64,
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
      await loadingTask?.destroy();
    } catch (error) {
      console.error("Error while cleaning up PDF:", error);
    }
  }
}
export { extractPdfText };
