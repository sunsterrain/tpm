import { READ_KB_DOCUMENT_PLUGIN_ID } from "../../state/ApplicationConstants.jsx";
export let handleArgsToolInfo = ({ args, toolInfo }) => {
  let record;
  if (!args) return "";
  try {
    record = JSON.parse(args);
  } catch (error) {}
  return record
    ? toolInfo?.id === READ_KB_DOCUMENT_PLUGIN_ID
      ? record.documentName?.trim() || ""
      : Object.keys(record)
          .map((item) => JSON.stringify(record[item]))
          .join(", ")
    : `(${args.length}) ` + args;
};
