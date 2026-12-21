let options = {
  "Snapshot not found": {
    id: "AFXviJ",
  },
  "Not authorized": {
    id: "M2Ly4m",
  },
  "Session expired": {
    id: "4-sAss",
  },
};
function SnapshotErrorTranslations(props) {
  return options[props] || null;
}
export { SnapshotErrorTranslations };
