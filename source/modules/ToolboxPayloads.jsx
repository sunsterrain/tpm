import { ToolboxSection11 as ToolboxSection11Import } from "./Toolbox.jsx";
import { i as Toolbox_i } from "./Toolbox.jsx";
import { f as Toolbox_f } from "./Toolbox.jsx";
import { j as Toolbox_j, H as Toolbox_H } from "./Toolbox.jsx";
import { ToolboxSection10 as ToolboxSection10Import } from "./Toolbox.jsx";
import "./providers/UsageLimitUtilities.jsx";
let ToolboxPayloadsSection1;
var ToolboxSection11 = ToolboxSection11Import;
let u = {
  papaparse: () => fetch("/payloads/100703.json").then(r => r.json()).then(value => ({
    default: value
  })),
  xlsx: () => fetch("/payloads/415304.json").then(r => r.json()).then(value => ({
    default: value
  })),
  lodash: () => fetch("/payloads/963361.json").then(r => r.json()).then(value => ({
    default: value
  })),
  jszip: () => fetch("/payloads/277394.json").then(r => r.json()).then(value => ({
    default: value
  })),
  "pdf-lib": () => fetch("/payloads/619703.json").then(r => r.json()).then(value => ({
    default: value
  })),
  docx: () => fetch("/payloads/5464.json").then(r => r.json()).then(value => ({
    default: value
  })),
  pptxgenjs: () => fetch("/payloads/740658.json").then(r => r.json()).then(value => ({
    default: value
  })),
  jimp: () => fetch("/payloads/662997.json").then(r => r.json()).then(value => ({
    default: value
  })),
  ffmpeg: () => fetch("/payloads/879329.json").then(r => r.json()).then(value => ({
    default: value
  }))
};
async function c(o = []) {
  if (!Array.isArray(o) || o.some(o => "string" != typeof o)) throw Error("libraries must be an array of library names.");
  let s = o.filter(o => !Toolbox_f.includes(o));
  if (s.length) throw Error(`Unsupported Toolbox libraries: ${s.join(", ")}. Available libraries: ${Toolbox_f.join(", ")}.`);
  if (new Set(o).size !== o.length) throw Error("libraries must not contain duplicate names.");
  return (await Promise.all(o.map(o => u[o]()))).flatMap(({
    default: o
  }) => o.libraries || [{
    name: o.name,
    hash: o.hash,
    code: o.code
  }]);
}
var ToolboxSection10 = ToolboxSection10Import;
let m = {
  numpy: () => fetch("/payloads/586318.json").then(r => r.json()).then(value => ({
    default: value
  })),
  pandas: () => fetch("/payloads/336199.json").then(r => r.json()).then(value => ({
    default: value
  })),
  matplotlib: () => fetch("/payloads/782524.json").then(r => r.json()).then(value => ({
    default: value
  })),
  pillow: () => fetch("/payloads/510329.json").then(r => r.json()).then(value => ({
    default: value
  })),
  seaborn: () => fetch("/payloads/586922.json").then(r => r.json()).then(value => ({
    default: value
  })),
  plotly: () => fetch("/payloads/133929.json").then(r => r.json()).then(value => ({
    default: value
  })),
  bokeh: () => fetch("/payloads/26894.json").then(r => r.json()).then(value => ({
    default: value
  })),
  openpyxl: () => fetch("/payloads/571565.json").then(r => r.json()).then(value => ({
    default: value
  })),
  pypdf2: () => fetch("/payloads/273860.json").then(r => r.json()).then(value => ({
    default: value
  })),
  "python-docx": () => fetch("/payloads/81610.json").then(r => r.json()).then(value => ({
    default: value
  })),
  requests: () => fetch("/payloads/820466.json").then(r => r.json()).then(value => ({
    default: value
  })),
  beautifulsoup4: () => fetch("/payloads/297990.json").then(r => r.json()).then(value => ({
    default: value
  })),
  jinja2: () => fetch("/payloads/557252.json").then(r => r.json()).then(value => ({
    default: value
  })),
  jsonschema: () => fetch("/payloads/543674.json").then(r => r.json()).then(value => ({
    default: value
  }))
};
async function h(s = []) {
  if (!Array.isArray(s) || s.some(o => !ToolboxSection10.f.includes(o))) throw Error(`Python packages must be an array containing only: ${ToolboxSection10.f.join(", ")}.`);
  if (new Set(s).size !== s.length) throw Error("Python packages must not contain duplicate names.");
  return [...new Map((await Promise.all([fetch("/payloads/173080.json").then(r => r.json()).then(value => ({
    default: value
  })), ...s.map(o => m[o]())])).flatMap(({
    default: {
      libraries
    }
  }) => libraries.map(o => [o.hash, o]))).values()];
}
async function handleFunctionNameParams({
  functionName,
  params
}) {
  if (functionName === ToolboxSection11.h.id) return {
    language: "javascript",
    code: Toolbox_i,
    params: {
      code: params.code
    },
    libraries: await c(params.libraries)
  };
  if (functionName === Toolbox_j.id) return {
    language: "python",
    code: Toolbox_H,
    params: {
      code: params.code,
      packages: params.packages || []
    },
    libraries: await h(params.packages)
  };
  throw Error(`Unsupported Toolbox function: ${functionName}`);
}
let f = o => `${(3 * o / 4 / 1e6).toFixed(1)} MB`;
function ToolboxPayloads_Z({
  attachmentsLength,
  executionLength,
  maxRequestLength
}) {
  if (executionLength + attachmentsLength <= maxRequestLength) return;
  let u = Math.max(0, maxRequestLength - executionLength),
    c = Error(`The selected attachments are too large for one Toolbox call. They total about ${f(attachmentsLength)}, but this call can accept at most ${f(u)} of attachments; the selected libraries or packages share the same request limit. Select fewer or smaller attachments per call, request only libraries or packages that are not already loaded in the session, or ask the user for a smaller file.`);
  throw c.code = "ATTACHMENTS_TOO_LARGE", c;
}
const ToolboxPayloads_K = o => 4 * Math.ceil(o / 3) + 128;
const ToolboxPayloads_Q = o => o.code.length + JSON.stringify(o.params).length + o.libraries.reduce((o, s) => o + s.code.length + 3, 0);
const ToolboxPayloads_d = ({
  runsOnServer
}) => (runsOnServer ? 0x6400000 : 0x10000000) - 4194304;
let y = new Set(["http:", "https:"]);
const ToolboxPayloads_f = o => {
  let s;
  try {
    s = new URL(o);
  } catch {
    return "[invalid URL]";
  }
  return y.has(s.protocol) ? `${s.origin}${s.pathname}` : `[${s.protocol} URL]`;
};
ToolboxPayloadsSection1 = {
  f: ToolboxPayloads_f
};
export { ToolboxPayloadsSection1 };
export { handleFunctionNameParams };
export { ToolboxPayloads_Q, ToolboxPayloads_d, ToolboxPayloads_Z, ToolboxPayloads_K };
export { ToolboxPayloads_f };
