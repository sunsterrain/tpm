import { TYPINGMIND_ATTACHMENT_TYPE } from "../state/ApplicationConstants.jsx";
let getAttachmentParameterNames = (value) =>
  Object.entries(value?.properties || {})
    .filter(
      ([, value2]) =>
        value2?.type === TYPINGMIND_ATTACHMENT_TYPE ||
        (value2?.type === "array" &&
          value2.items?.type === TYPINGMIND_ATTACHMENT_TYPE),
    )
    .map(([value2]) => value2);
const collectAttachmentParameterIDs = ({ parameters, params }) =>
  getAttachmentParameterNames(parameters).flatMap((item) => {
    let value = params?.[item];
    return (Array.isArray(value) ? value : [value]).filter(
      (item2) => typeof item2 == "string" && item2,
    );
  });
const resolveAttachmentParameters = ({
  parameters,
  params,
  attachmentRegistry,
}) => {
  let attachmentParameterNames = getAttachmentParameterNames(parameters);
  if (!attachmentParameterNames.length || !params) return params;
  let callback = (value) =>
      attachmentRegistry?.[value]?.metadata?.name || value,
    result = {
      ...params,
    };
  for (let attachmentParameterName of attachmentParameterNames) {
    let value = result[attachmentParameterName];
    result[attachmentParameterName] = Array.isArray(value)
      ? value.map(callback)
      : callback(value);
  }
  return result;
};
const annotateAttachmentParameters = (value) => {
  let attachmentParameterNames = getAttachmentParameterNames(value);
  if (!attachmentParameterNames.length) return value;
  let options = {
    ...value.properties,
  };
  for (let attachmentParameterName of attachmentParameterNames) {
    let option = options[attachmentParameterName],
      joined = [
        option.description,
        "Pass an attachment id from the <CHAT_ATTACHMENTS> list.",
      ]
        .filter(Boolean)
        .join(" ");
    options[attachmentParameterName] =
      option.type === "array"
        ? {
            ...option,
            description: joined,
            items: {
              ...option.items,
              type: "string",
            },
          }
        : {
            ...option,
            description: joined,
            type: "string",
          };
  }
  return {
    ...value,
    properties: options,
  };
};
export {
  resolveAttachmentParameters,
  annotateAttachmentParameters,
  getAttachmentParameterNames,
  collectAttachmentParameterIDs,
};
