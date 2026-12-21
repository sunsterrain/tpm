import './stage-only.mjs';
import fs from "node:fs";
const src = "../src/",
  dest = "source/public/";
for (const name of fs.readdirSync(src))
  if (!["_next", "app", "404.html", "index.html", ".DS_Store"].includes(name))
    fs.cpSync(src + name, dest + name, { recursive: true });
fs.cpSync(src + "_next/static/media", dest + "media", { recursive: true });
const styles = [
  "2vgfmie13p-d3",
  "3qd26821xv_hk",
  "2cvxhhfyty1gk",
  "39599kjvy1iyq",
  "2k4d71vy9bl0p",
];
fs.writeFileSync(
  "source/styles/site.css",
  styles
    .map((id) =>
      fs
        .readFileSync(src + "_next/static/chunks/" + id + ".css", "utf8")
        .replaceAll("../media/", "/media/"),
    )
    .join("\n"),
);
fs.copyFileSync(
  "node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
  dest + "pdf.worker.min.mjs",
);
