import { TYPINGMIND_ATTACHMENT_TYPE } from "../state/ApplicationConstants.jsx";
const getAttachmentParameterNames = (parameters) =>
  Object.entries(parameters?.properties || {})
    .filter(
      ([, property]) =>
        property?.type === TYPINGMIND_ATTACHMENT_TYPE ||
        (property?.type === "array" &&
          property.items?.type === TYPINGMIND_ATTACHMENT_TYPE),
    )
    .map(([parameterName]) => parameterName);
const collectAttachmentParameterIDs = ({ parameters, params }) =>
  getAttachmentParameterNames(parameters).flatMap((attachmentParameterName) => {
    const param = params?.[attachmentParameterName];
    return (Array.isArray(param) ? param : [param]).filter(
      (attachmentID) => typeof attachmentID == "string" && attachmentID,
    );
  });
const resolveAttachmentParameters = ({
  parameters,
  params,
  attachmentRegistry,
}) => {
  const attachmentParameterNames = getAttachmentParameterNames(parameters);
  if (!attachmentParameterNames.length || !params) return params;
  const getMetadataName = (attachmentID) =>
    attachmentRegistry?.[attachmentID]?.metadata?.name || attachmentID;
  const result = {
    ...params,
  };
  for (const attachmentParameterName of attachmentParameterNames) {
    const parameterValue = result[attachmentParameterName];
    result[attachmentParameterName] = Array.isArray(parameterValue)
      ? parameterValue.map(getMetadataName)
      : getMetadataName(parameterValue);
  }
  return result;
};
const annotateAttachmentParameters = (parameters) => {
  const attachmentParameterNames = getAttachmentParameterNames(parameters);
  if (!attachmentParameterNames.length) return parameters;
  const options = {
    ...parameters.properties,
  };
  for (const attachmentParameterName of attachmentParameterNames) {
    const option = options[attachmentParameterName];
    const joined = [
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
    ...parameters,
    properties: options,
  };
};
export {
  resolveAttachmentParameters,
  annotateAttachmentParameters,
  getAttachmentParameterNames,
  collectAttachmentParameterIDs,
};
