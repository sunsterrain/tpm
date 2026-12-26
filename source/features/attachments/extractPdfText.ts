let pdfJsPromise: any;
export async function extractPdfText(blob: Blob) {
  let loadingTask;
  try {
    if (!pdfJsPromise) {
      pdfJsPromise = (async () => {
        const pdfjs = await import("pdfjs-dist");
        {
          const { default: workerSource } = await import("./PdfWorker.ts");
          pdfjs.GlobalWorkerOptions.workerSrc = workerSource;
        }
        return pdfjs;
      })().catch((error) => {
        pdfJsPromise = undefined;
        throw error;
      });
    }
    const pdfjsLibrary = await pdfJsPromise;
    const buffer = await blob.arrayBuffer();
    loadingTask = pdfjsLibrary.getDocument({
      data: buffer,
      cMapUrl: "/lib/pdfjs/cmaps/",
      cMapPacked: true,
      enableXfa: true,
      useSystemFonts: true,
    });
    const promise = await loadingTask.promise;
    let extractedText = "";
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
      const page = await promise.getPage(index);
      const textContent = await page.getTextContent();
      let strs = "";
      try {
        for (let textItemIndex = 0; textItemIndex < textContent.items.length; textItemIndex++) {
          const textContentItem = textContent.items[textItemIndex];
          const nextTextItem = textContent.items[textItemIndex + 1];
          strs += textContentItem.str;
          if (nextTextItem) {
            const currentY = textContentItem.transform[5];
            const nextY = nextTextItem.transform[5];
            const currentX = textContentItem.transform[4];
            const nextX = nextTextItem.transform[4];
            const fontHeight = textContentItem.transform[3];
            const width = textContentItem.width || 0;
            const verticalGap = Math.abs(currentY - nextY);
            const horizontalGap = nextX - (currentX + width);
            if (verticalGap > 0.5 * fontHeight) {
              if (verticalGap > 1.5 * fontHeight) {
                strs += "\n\n";
              } else {
                strs += "\n";
              }
            } else if (horizontalGap > 0.3 * fontHeight) {
              const spaceWidth = 0.5 * fontHeight;
              const gapInSpaces = Math.round(horizontalGap / spaceWidth);
              const spaceCount = Math.min(gapInSpaces, 20);
              strs += " ".repeat(spaceCount);
            }
          }
        }
      } catch (error) {
        console.error("Error while processing text item: ", error);
        console.error("fall back to simple parsing");
        strs = textContent.items.map((textContentItem: any) => textContentItem.str).join(" ");
      }
      extractedText += strs + "\n";
    }
    if (extractedText.trim().length > 0)
      return {
        state: "success",
        content: extractedText.trim(),
        thumbnailBase64,
        numPages: promise.numPages,
      };
    return {
      state: "error",
      content: extractedText.trim(),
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
