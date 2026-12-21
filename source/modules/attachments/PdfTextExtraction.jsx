let e;
async function extractPdfText(r) {
  let n;
  try {
    let i = await (!e &&
        (e = (async () => {
          let e = await import("pdfjs-dist");
          {
            let { default: r } = await import("../PdfWorker.js");
            e.GlobalWorkerOptions.workerSrc = r;
          }
          return e;
        })().catch((t) => {
          e = void 0;
          throw t;
        })),
      e),
      o = await r.arrayBuffer();
    n = i.getDocument({
      data: o,
      cMapUrl: "/lib/pdfjs/cmaps/",
      cMapPacked: true,
      enableXfa: true,
      useSystemFonts: true,
    });
    let a = await n.promise,
      s = "",
      f = null;
    try {
      if ("u" > typeof document) {
        let t = await a.getPage(1),
          e = t.getViewport({
            scale: 1,
          }),
          r = Math.min(50 / e.height, 1),
          n = t.getViewport({
            scale: r,
          }),
          i = document.createElement("canvas"),
          o = i.getContext("2d");
        i.height = n.height;
        i.width = n.width;
        await t.render({
          canvasContext: o,
          viewport: n,
        }).promise;
        f = i.toDataURL("image/png");
      }
    } catch (error) {
      console.error("Error generating PDF thumbnail:", error);
    }
    for (let t = 1; t <= a.numPages; t++) {
      let e = await a.getPage(t),
        r = await e.getTextContent(),
        n = "";
      try {
        for (let t = 0; t < r.items.length; t++) {
          let e = r.items[t],
            i = r.items[t + 1];
          n += e.str;
          if (i) {
            let t = e.transform[5],
              r = i.transform[5],
              o = e.transform[4],
              a = i.transform[4],
              s = e.transform[3],
              f = e.width || 0,
              l = Math.abs(t - r),
              u = a - (o + f);
            if (l > 0.5 * s) l > 1.5 * s ? (n += "\n\n") : (n += "\n");
            else if (u > 0.3 * s) {
              let t = 0.5 * s,
                e = Math.round(u / t),
                r = Math.min(e, 20);
              n += " ".repeat(r);
            }
          }
        }
      } catch (error) {
        console.error("Error while processing text item: ", error);
        console.error("fall back to simple parsing");
        n = r.items.map((t) => t.str).join(" ");
      }
      s += n + "\n";
    }
    if (s.trim().length > 0)
      return {
        state: "success",
        content: s.trim(),
        thumbnailBase64: f,
        numPages: a.numPages,
      };
    return {
      state: "error",
      content: s.trim(),
      thumbnailBase64: f,
      numPages: a.numPages,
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
      await n?.destroy();
    } catch (error) {
      console.error("Error while cleaning up PDF:", error);
    }
  }
}
export { extractPdfText };
