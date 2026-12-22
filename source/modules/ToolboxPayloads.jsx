import { ToolboxSection11 as ToolboxSection11Import } from "./Toolbox.jsx";
import { TOOLBOX_RUN_JS_SOURCE } from "./Toolbox.jsx";
import { TOOLBOX_BUILTIN_LIBRARIES } from "./Toolbox.jsx";
import {
  TOOLBOX_RUN_PYTHON_TOOL,
  TOOLBOX_RUN_PYTHON_SOURCE,
} from "./Toolbox.jsx";
import { ToolboxSection10 as ToolboxSection10Import } from "./Toolbox.jsx";
import "./providers/UsageLimitUtilities.jsx";
let ToolboxPayloadsSection1;
var ToolboxSection11 = ToolboxSection11Import;
let options = {
  papaparse: () =>
    fetch("/payloads/100703.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  xlsx: () =>
    fetch("/payloads/415304.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  lodash: () =>
    fetch("/payloads/963361.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  jszip: () =>
    fetch("/payloads/277394.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  "pdf-lib": () =>
    fetch("/payloads/619703.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  docx: () =>
    fetch("/payloads/5464.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  pptxgenjs: () =>
    fetch("/payloads/740658.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  jimp: () =>
    fetch("/payloads/662997.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  ffmpeg: () =>
    fetch("/payloads/879329.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
};
async function callback(value = []) {
  if (!Array.isArray(value) || value.some((item) => "string" != typeof item))
    throw Error("libraries must be an array of library names.");
  let filtered = value.filter(
    (item) => !TOOLBOX_BUILTIN_LIBRARIES.includes(item),
  );
  if (filtered.length)
    throw Error(
      `Unsupported Toolbox libraries: ${filtered.join(", ")}. Available libraries: ${TOOLBOX_BUILTIN_LIBRARIES.join(", ")}.`,
    );
  if (new Set(value).size !== value.length)
    throw Error("libraries must not contain duplicate names.");
  return (await Promise.all(value.map((item) => options[item]()))).flatMap(
    ({ default: default2 }) =>
      default2.libraries || [
        {
          name: default2.name,
          hash: default2.hash,
          code: default2.code,
        },
      ],
  );
}
var ToolboxSection10 = ToolboxSection10Import;
let options2 = {
  numpy: () =>
    fetch("/payloads/586318.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  pandas: () =>
    fetch("/payloads/336199.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  matplotlib: () =>
    fetch("/payloads/782524.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  pillow: () =>
    fetch("/payloads/510329.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  seaborn: () =>
    fetch("/payloads/586922.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  plotly: () =>
    fetch("/payloads/133929.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  bokeh: () =>
    fetch("/payloads/26894.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  openpyxl: () =>
    fetch("/payloads/571565.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  pypdf2: () =>
    fetch("/payloads/273860.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  "python-docx": () =>
    fetch("/payloads/81610.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  requests: () =>
    fetch("/payloads/820466.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  beautifulsoup4: () =>
    fetch("/payloads/297990.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  jinja2: () =>
    fetch("/payloads/557252.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
  jsonschema: () =>
    fetch("/payloads/543674.json")
      .then((result) => result.json())
      .then((value) => ({
        default: value,
      })),
};
async function callback2(value2 = []) {
  if (
    !Array.isArray(value2) ||
    value2.some((item) => !ToolboxSection10.f.includes(item))
  )
    throw Error(
      `Python packages must be an array containing only: ${ToolboxSection10.f.join(", ")}.`,
    );
  if (new Set(value2).size !== value2.length)
    throw Error("Python packages must not contain duplicate names.");
  return [
    ...new Map(
      (
        await Promise.all([
          fetch("/payloads/173080.json")
            .then((result) => result.json())
            .then((value) => ({
              default: value,
            })),
          ...value2.map((item) => options2[item]()),
        ])
      ).flatMap(({ default: { libraries } }) =>
        libraries.map((library) => [library.hash, library]),
      ),
    ).values(),
  ];
}
async function handleFunctionNameParams({ functionName, params }) {
  if (functionName === ToolboxSection11.h.id)
    return {
      language: "javascript",
      code: TOOLBOX_RUN_JS_SOURCE,
      params: {
        code: params.code,
      },
      libraries: await callback(params.libraries),
    };
  if (functionName === TOOLBOX_RUN_PYTHON_TOOL.id)
    return {
      language: "python",
      code: TOOLBOX_RUN_PYTHON_SOURCE,
      params: {
        code: params.code,
        packages: params.packages || [],
      },
      libraries: await callback2(params.packages),
    };
  throw Error(`Unsupported Toolbox function: ${functionName}`);
}
let callback3 = (value) => `${((3 * value) / 4 / 1e6).toFixed(1)} MB`;
function assertInlineContentFits({
  attachmentsLength,
  executionLength,
  maxRequestLength,
}) {
  if (executionLength + attachmentsLength <= maxRequestLength) return;
  let value = Math.max(0, maxRequestLength - executionLength),
    ErrorResult = Error(
      `The selected attachments are too large for one Toolbox call. They total about ${callback3(attachmentsLength)}, but this call can accept at most ${callback3(value)} of attachments; the selected libraries or packages share the same request limit. Select fewer or smaller attachments per call, request only libraries or packages that are not already loaded in the session, or ask the user for a smaller file.`,
    );
  ErrorResult.code = "ATTACHMENTS_TOO_LARGE";
  throw ErrorResult;
}
const estimateBase64Length = (value) => 4 * Math.ceil(value / 3) + 128;
const estimateExecutionPayloadLength = (value) =>
  value.code.length +
  JSON.stringify(value.params).length +
  value.libraries.reduce(
    (accumulator, item) => accumulator + item.code.length + 3,
    0,
  );
const getMaxInlinePayloadLength = ({ runsOnServer }) =>
  (runsOnServer ? 0x6400000 : 0x10000000) - 4194304;
let set = new Set(["http:", "https:"]);
const ToolboxPayloads = (props) => {
  let value;
  try {
    value = new URL(props);
  } catch {
    return "[invalid URL]";
  }
  return set.has(value.protocol)
    ? `${value.origin}${value.pathname}`
    : `[${value.protocol} URL]`;
};
ToolboxPayloadsSection1 = {
  f: ToolboxPayloads,
};
export { ToolboxPayloadsSection1 };
export { handleFunctionNameParams };
export {
  estimateExecutionPayloadLength,
  getMaxInlinePayloadLength,
  assertInlineContentFits,
  estimateBase64Length,
};
export { ToolboxPayloads };
