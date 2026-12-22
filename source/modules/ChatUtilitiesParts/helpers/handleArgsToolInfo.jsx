import { READ_KB_DOCUMENT_PLUGIN_ID } from "../../state/ApplicationConstants.jsx";
export const handleArgsToolInfo = ({ args, toolInfo }) => {
  let parsedArgs;
  if (!args) return "";
  try {
    parsedArgs = JSON.parse(args);
  } catch (error) {}
  if (!parsedArgs) {
    return `(${args.length}) ` + args;
  }
  if (toolInfo?.id === READ_KB_DOCUMENT_PLUGIN_ID) {
    return parsedArgs.documentName?.trim() || "";
  }
  return Object.keys(parsedArgs)
    .map((parsedArgsKey) => JSON.stringify(parsedArgs[parsedArgsKey]))
    .join(", ");
};
