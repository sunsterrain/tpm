let t = {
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
function SnapshotErrorTranslations(e) {
  return t[e] || null;
}
export { SnapshotErrorTranslations };
