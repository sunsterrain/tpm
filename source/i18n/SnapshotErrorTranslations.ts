const options: Record<string, any> = {
  "Snapshot not found": {
    id: "The requested snapshot was not found.",
  },
  "Not authorized": {
    id: "You're signed out or your session has expired. Refresh the page and try again.",
  },
  "Session expired": {
    id: "Your session has expired. Refresh the page and try again.",
  },
};

export function SnapshotErrorTranslations(props: any) {
  return options[props] || null;
}
