/**
 * Clicks a temporary link so the browser saves `href` under `fileName`.
 * `attach: false` leaves the link out of the page, so open menus don't see an outside click.
 */
export function clickDownloadLink({
  href,
  fileName,
  attach = true,
}: {
  href: string;
  fileName: string;
  attach?: boolean;
}) {
  const downloadLink = document.createElement("a");
  downloadLink.setAttribute("href", href);
  downloadLink.setAttribute("download", fileName);
  if (attach) document.body.appendChild(downloadLink);
  downloadLink.click();
  if (attach) downloadLink.remove();
}

/** Saves a blob as a file. `revokeDelay` keeps the blob address alive a little longer. */
export function downloadBlob({
  blob,
  fileName,
  attach,
  revokeDelay = 0,
}: {
  blob: Blob;
  fileName: string;
  attach?: boolean;
  revokeDelay?: number;
}) {
  const objectURL = URL.createObjectURL(blob);
  clickDownloadLink({ href: objectURL, fileName, attach });
  if (revokeDelay) setTimeout(() => URL.revokeObjectURL(objectURL), revokeDelay);
  else URL.revokeObjectURL(objectURL);
}
