import JSZip from "jszip";

export async function pptxToText(data) {
  const archive = await JSZip.loadAsync(data);
  const slides = archive.file(/^ppt\/slides\/slide\d+\.xml$/).sort((a, b) =>
    a.name.localeCompare(b.name, "en", {
      numeric: true,
    }),
  );
  return (
    await Promise.all(
      slides.map(async (slide) =>
        Array.from(
          new DOMParser()
            .parseFromString(await slide.async("string"), "application/xml")
            .getElementsByTagName("a:t"),
          (node) => node.textContent,
        ).join(" "),
      ),
    )
  ).join("\n");
}
