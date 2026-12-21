import { TYPINGMIND_ATTACHMENT_TYPE } from "../state/ApplicationConstants.jsx";
let getAttachmentParameterNames = (o) =>
  Object.entries(o?.properties || {})
    .filter(
      ([, o]) =>
        o?.type === TYPINGMIND_ATTACHMENT_TYPE ||
        (o?.type === "array" && o.items?.type === TYPINGMIND_ATTACHMENT_TYPE),
    )
    .map(([o]) => o);
const collectAttachmentParameterIDs = ({ parameters, params }) =>
  getAttachmentParameterNames(parameters).flatMap((o) => {
    let l = params?.[o];
    return (Array.isArray(l) ? l : [l]).filter(
      (o) => "string" == typeof o && o,
    );
  });
const resolveAttachmentParameters = ({
  parameters,
  params,
  attachmentRegistry,
}) => {
  let c = getAttachmentParameterNames(parameters);
  if (!c.length || !params) return params;
  let d = (o) => attachmentRegistry?.[o]?.metadata?.name || o,
    p = {
      ...params,
    };
  for (let o of c) {
    let s = p[o];
    p[o] = Array.isArray(s) ? s.map(d) : d(s);
  }
  return p;
};
const annotateAttachmentParameters = (o) => {
  let s = getAttachmentParameterNames(o);
  if (!s.length) return o;
  let u = {
    ...o.properties,
  };
  for (let o of s) {
    let s = u[o],
      l = [
        s.description,
        "Pass an attachment id from the <CHAT_ATTACHMENTS> list.",
      ]
        .filter(Boolean)
        .join(" ");
    u[o] =
      "array" === s.type
        ? {
            ...s,
            description: l,
            items: {
              ...s.items,
              type: "string",
            },
          }
        : {
            ...s,
            description: l,
            type: "string",
          };
  }
  return {
    ...o,
    properties: u,
  };
};
export {
  resolveAttachmentParameters,
  annotateAttachmentParameters,
  getAttachmentParameterNames,
  collectAttachmentParameterIDs,
};
