import JSZip from "jszip";

export async function pptxToText(data: any) {
  const archive = await JSZip.loadAsync(data);
  const slides = archive.file(/^ppt\/slides\/slide\d+\.xml$/).sort((firstSlide, secondSlide) =>
    firstSlide.name.localeCompare(secondSlide.name, "en", {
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
