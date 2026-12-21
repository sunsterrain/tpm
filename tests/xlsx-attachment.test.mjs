// The attachment reader calls read() and utils.sheet_to_txt() from "xlsx"
// (source/modules/attachments/AttachmentTextExtraction.jsx). The bundle shipped
// xlsx 0.20.3; this guards that exact call pattern and the pinned version.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as XLSX from "xlsx";

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["Name", "Qty"], ["Widget", 3], ["Café ünï", 0]]), "Sheet1");
XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["only"], ["second sheet"]]), "Second");
const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

test("xlsx is the version the original bundle shipped", () => {
  assert.equal(XLSX.version, "0.20.3");
  assert.equal(JSON.parse(fs.readFileSync("package.json", "utf8")).dependencies.xlsx.includes("0.20.3"), true);
});

test("read + sheet_to_txt reproduce sheet names and text, as the attachment reader uses them", () => {
  const r = XLSX.read(ab);
  assert.deepEqual(r.SheetNames, ["Sheet1", "Second"]);
  let text = "";
  r.SheetNames.forEach((n) => (text += XLSX.utils.sheet_to_txt(r.Sheets[n])));
  const plain = text.replace(/\u0000|\u00ff|\u00fe|\ufeff/g, "");
  assert.match(plain, /Widget\t3/);
  assert.match(plain, /Café ünï\t0/);
  assert.match(plain, /second sheet/);
});
