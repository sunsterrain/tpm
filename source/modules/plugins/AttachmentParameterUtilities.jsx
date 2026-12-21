import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
let AttachmentParameterUtilitiesApi;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
let l = o => Object.entries(o?.properties || {}).filter(([, o]) => o?.type === ApplicationConstantsApi.B || o?.type === "array" && o.items?.type === ApplicationConstantsApi.B).map(([o]) => o);
AttachmentParameterUtilitiesApi = {
  j: ({
    parameters,
    params
  }) => l(parameters).flatMap(o => {
    let l = params?.[o];
    return (Array.isArray(l) ? l : [l]).filter(o => "string" == typeof o && o);
  }),
  c: l,
  Z: ({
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
  },
  M: o => {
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
  }
};
export { AttachmentParameterUtilitiesApi };
