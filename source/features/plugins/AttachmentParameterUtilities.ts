import type { Attachment } from "../../shared/types";
import { TYPINGMIND_ATTACHMENT_TYPE } from "../../shared/constants/ApplicationConstants.ts";

export const getAttachmentParameterNames = (parameters: Record<string, any> | undefined) =>
  Object.entries<any>(parameters?.properties || {})
    .filter(
      ([, property]) =>
        property?.type === TYPINGMIND_ATTACHMENT_TYPE ||
        (property?.type === "array" && property.items?.type === TYPINGMIND_ATTACHMENT_TYPE),
    )
    .map(([parameterName]) => parameterName);

export const collectAttachmentParameterIDs = ({
  parameters,
  params,
}: {
  parameters: any;
  params: Record<string, any>;
}) =>
  getAttachmentParameterNames(parameters).flatMap((attachmentParameterName) => {
    const param = params?.[attachmentParameterName];
    return (Array.isArray(param) ? param : [param]).filter(
      (attachmentID) => typeof attachmentID == "string" && attachmentID,
    );
  });

export const resolveAttachmentParameters = ({
  parameters,
  params,
  attachmentRegistry,
}: {
  parameters: Record<string, any> | undefined;
  params: Record<string, any>;
  attachmentRegistry: Record<string, Attachment>;
}) => {
  const attachmentParameterNames = getAttachmentParameterNames(parameters);
  if (!attachmentParameterNames.length || !params) return params;
  const getMetadataName = (attachmentID: string) =>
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

export const annotateAttachmentParameters = (parameters: any) => {
  const attachmentParameterNames = getAttachmentParameterNames(parameters);
  if (!attachmentParameterNames.length) return parameters;
  const properties = {
    ...parameters.properties,
  };
  for (const attachmentParameterName of attachmentParameterNames) {
    const option = properties[attachmentParameterName];
    const description = [
      option.description,
      "Pass an attachment id from the <CHAT_ATTACHMENTS> list.",
    ]
      .filter(Boolean)
      .join(" ");
    properties[attachmentParameterName] =
      option.type === "array"
        ? {
            ...option,
            description: description,
            items: {
              ...option.items,
              type: "string",
            },
          }
        : {
            ...option,
            description: description,
            type: "string",
          };
  }
  return {
    ...parameters,
    properties,
  };
};
