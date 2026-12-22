const options = {
  "Snapshot not found": {
    id: "AFXviJ" /* The requested snapshot was not found. */,
  },
  "Not authorized": {
    id: "M2Ly4m" /* You're signed out or your session has expired. Refresh the page and try again. */,
  },
  "Session expired": {
    id: "4-sAss" /* Your session has expired. Refresh the page and try again. */,
  },
};
function SnapshotErrorTranslations(props) {
  return options[props] || null;
}
export { SnapshotErrorTranslations };
