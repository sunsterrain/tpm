import { ApplicationConstants_B } from "../state/ApplicationConstants.jsx";
let l = o => Object.entries(o?.properties || {}).filter(([, o]) => o?.type === ApplicationConstants_B || o?.type === "array" && o.items?.type === ApplicationConstants_B).map(([o]) => o);
const AttachmentParameterUtilities_j = ({
  parameters,
  params
}) => l(parameters).flatMap(o => {
  let l = params?.[o];
  return (Array.isArray(l) ? l : [l]).filter(o => "string" == typeof o && o);
});
const AttachmentParameterUtilities_Z = ({
  parameters,
  params,
  attachmentRegistry
}) => {
  let c = l(parameters);
  if (!c.length || !params) return params;
  let d = o => attachmentRegistry?.[o]?.metadata?.name || o,
    p = {
      ...params
    };
  for (let o of c) {
    let s = p[o];
    p[o] = Array.isArray(s) ? s.map(d) : d(s);
  }
  return p;
};
const AttachmentParameterUtilities_M = o => {
  let s = l(o);
  if (!s.length) return o;
  let u = {
    ...o.properties
  };
  for (let o of s) {
    let s = u[o],
      l = [s.description, "Pass an attachment id from the <CHAT_ATTACHMENTS> list."].filter(Boolean).join(" ");
    u[o] = "array" === s.type ? {
      ...s,
      description: l,
      items: {
        ...s.items,
        type: "string"
      }
    } : {
      ...s,
      description: l,
      type: "string"
    };
  }
  return {
    ...o,
    properties: u
  };
};
export { AttachmentParameterUtilities_Z, AttachmentParameterUtilities_M, l as c, AttachmentParameterUtilities_j };
