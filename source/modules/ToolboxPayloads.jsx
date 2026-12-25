import {
  TOOLBOX_RUN_JS_FUNCTION,
  PYTHON_PACKAGES,
  TOOLBOX_RUN_JS_SOURCE,
  TOOLBOX_BUILTIN_LIBRARIES,
  TOOLBOX_RUN_PYTHON_TOOL,
  TOOLBOX_RUN_PYTHON_SOURCE,
} from "./Toolbox.jsx";
import "./providers/UsageLimitUtilities.jsx";
const options = {
  papaparse: () =>
    fetch("/payloads/100703.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  xlsx: () =>
    fetch("/payloads/415304.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  lodash: () =>
    fetch("/payloads/963361.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  jszip: () =>
    fetch("/payloads/277394.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  "pdf-lib": () =>
    fetch("/payloads/619703.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  docx: () =>
    fetch("/payloads/5464.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  pptxgenjs: () =>
    fetch("/payloads/740658.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  jimp: () =>
    fetch("/payloads/662997.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  ffmpeg: () =>
    fetch("/payloads/879329.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
};
async function validateLibraries(libraries = []) {
  if (
    !Array.isArray(libraries) ||
    libraries.some((library) => typeof library != "string")
  )
    throw Error("libraries must be an array of library names.");
  const filtered = libraries.filter(
    (library) => !TOOLBOX_BUILTIN_LIBRARIES.includes(library),
  );
  if (filtered.length)
    throw Error(
      `Unsupported Toolbox libraries: ${filtered.join(", ")}. Available libraries: ${TOOLBOX_BUILTIN_LIBRARIES.join(", ")}.`,
    );
  if (new Set(libraries).size !== libraries.length)
    throw Error("libraries must not contain duplicate names.");
  return (
    await Promise.all(libraries.map((library) => options[library]()))
  ).flatMap(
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
const PYTHON_PACKAGE_LOADERS = {
  numpy: () =>
    fetch("/payloads/586318.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  pandas: () =>
    fetch("/payloads/336199.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  matplotlib: () =>
    fetch("/payloads/782524.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  pillow: () =>
    fetch("/payloads/510329.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  seaborn: () =>
    fetch("/payloads/586922.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  plotly: () =>
    fetch("/payloads/133929.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  bokeh: () =>
    fetch("/payloads/26894.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  openpyxl: () =>
    fetch("/payloads/571565.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  pypdf2: () =>
    fetch("/payloads/273860.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  "python-docx": () =>
    fetch("/payloads/81610.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  requests: () =>
    fetch("/payloads/820466.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  beautifulsoup4: () =>
    fetch("/payloads/297990.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  jinja2: () =>
    fetch("/payloads/557252.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  jsonschema: () =>
    fetch("/payloads/543674.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
};
async function validatePythonPackages(packages = []) {
  if (
    !Array.isArray(packages) ||
    packages.some((item) => !PYTHON_PACKAGES.includes(item))
  )
    throw Error(
      `Python packages must be an array containing only: ${PYTHON_PACKAGES.join(", ")}.`,
    );
  if (new Set(packages).size !== packages.length)
    throw Error("Python packages must not contain duplicate names.");
  return [
    ...new Map(
      (
        await Promise.all([
          fetch("/payloads/173080.json")
            .then((response) => response.json())
            .then((response) => ({
              default: response,
            })),
          ...packages.map((item) => PYTHON_PACKAGE_LOADERS[item]()),
        ])
      ).flatMap(({ default: { libraries } }) =>
        libraries.map((library) => [library.hash, library]),
      ),
    ).values(),
  ];
}
async function handleFunctionNameParams({ functionName, params }) {
  if (functionName === TOOLBOX_RUN_JS_FUNCTION.id)
    return {
      language: "javascript",
      code: TOOLBOX_RUN_JS_SOURCE,
      params: {
        code: params.code,
      },
      libraries: await validateLibraries(params.libraries),
    };
  if (functionName === TOOLBOX_RUN_PYTHON_TOOL.id)
    return {
      language: "python",
      code: TOOLBOX_RUN_PYTHON_SOURCE,
      params: {
        code: params.code,
        packages: params.packages || [],
      },
      libraries: await validatePythonPackages(params.packages),
    };
  throw Error(`Unsupported Toolbox function: ${functionName}`);
}
const formatBase64Size = (attachmentsLength) =>
  `${((3 * attachmentsLength) / 4 / 1e6).toFixed(1)} MB`;
function assertInlineContentFits({
  attachmentsLength,
  executionLength,
  maxRequestLength,
}) {
  if (executionLength + attachmentsLength <= maxRequestLength) return;
  const attachmentsLength2 = Math.max(0, maxRequestLength - executionLength);
  const ErrorResult = Error(
    `The selected attachments are too large for one Toolbox call. They total about ${formatBase64Size(attachmentsLength)}, but this call can accept at most ${formatBase64Size(attachmentsLength2)} of attachments; the selected libraries or packages share the same request limit. Select fewer or smaller attachments per call, request only libraries or packages that are not already loaded in the session, or ask the user for a smaller file.`,
  );
  ErrorResult.code = "ATTACHMENTS_TOO_LARGE";
  throw ErrorResult;
}
const estimateBase64Length = (metadataSize) =>
  4 * Math.ceil(metadataSize / 3) + 128;
const estimateExecutionPayloadLength = (payload) =>
  payload.code.length +
  JSON.stringify(payload.params).length +
  payload.libraries.reduce(
    (accumulator, library) => accumulator + library.code.length + 3,
    0,
  );
const getMaxInlinePayloadLength = ({ runsOnServer }) =>
  (runsOnServer ? 0x6400000 : 0x10000000) - 4194304;
const set = new Set(["http:", "https:"]);
const ToolboxPayloads = (url) => {
  let uRL;
  try {
    uRL = new URL(url);
  } catch {
    return "[invalid URL]";
  }
  return set.has(uRL.protocol)
    ? `${uRL.origin}${uRL.pathname}`
    : `[${uRL.protocol} URL]`;
};
export { handleFunctionNameParams };
export {
  estimateExecutionPayloadLength,
  getMaxInlinePayloadLength,
  assertInlineContentFits,
  estimateBase64Length,
};
export { ToolboxPayloads };
