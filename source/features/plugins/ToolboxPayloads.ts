import {
  TOOLBOX_RUN_JS_FUNCTION,
  PYTHON_PACKAGES,
  TOOLBOX_RUN_JS_SOURCE,
  TOOLBOX_BUILTIN_LIBRARIES,
  TOOLBOX_RUN_PYTHON_TOOL,
  TOOLBOX_RUN_PYTHON_SOURCE,
} from "./Toolbox.ts";

const PACKAGE_LOADERS: Record<string, any> = {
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

async function validateLibraries(libraries: any[] = []) {
  if (!Array.isArray(libraries) || libraries.some((library) => typeof library != "string"))
    throw Error("libraries must be an array of library names.");
  const matchingLibraries = libraries.filter(
    (library) => !TOOLBOX_BUILTIN_LIBRARIES.includes(library),
  );
  if (matchingLibraries.length)
    throw Error(
      `Unsupported Toolbox libraries: ${matchingLibraries.join(", ")}. Available libraries: ${TOOLBOX_BUILTIN_LIBRARIES.join(", ")}.`,
    );
  if (new Set(libraries).size !== libraries.length)
    throw Error("libraries must not contain duplicate names.");
  return (await Promise.all(libraries.map((library) => PACKAGE_LOADERS[library]()))).flatMap(
    ({ default: bundle }: { default: any }) =>
      bundle.libraries || [
        {
          name: bundle.name,
          hash: bundle.hash,
          code: bundle.code,
        },
      ],
  );
}

const PYTHON_PACKAGE_LOADERS: Record<string, any> = {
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

async function validatePythonPackages(packages: any[] = []) {
  if (!Array.isArray(packages) || packages.some((item) => !PYTHON_PACKAGES.includes(item)))
    throw Error(`Python packages must be an array containing only: ${PYTHON_PACKAGES.join(", ")}.`);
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
        libraries.map((library: any) => [library.hash, library]),
      ),
    ).values(),
  ];
}

export async function buildToolboxPayload({
  functionName,
  params,
}: {
  functionName: string;
  params: Record<string, any>;
}) {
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

const formatBase64Size = (attachmentsLength: number) =>
  `${((3 * attachmentsLength) / 4 / 1_000_000).toFixed(1)} MB`;

export function assertInlineContentFits({
  attachmentsLength,
  executionLength,
  maxRequestLength,
}: {
  attachmentsLength: number;
  executionLength: any;
  maxRequestLength: number;
}) {
  if (executionLength + attachmentsLength <= maxRequestLength) return;
  const maxAttachmentsLength = Math.max(0, maxRequestLength - executionLength);
  const toolboxError: any = Error(
    `The selected attachments are too large for one Toolbox call. They total about ${formatBase64Size(attachmentsLength)}, but this call can accept at most ${formatBase64Size(maxAttachmentsLength)} of attachments; the selected libraries or packages share the same request limit. Select fewer or smaller attachments per call, request only libraries or packages that are not already loaded in the session, or ask the user for a smaller file.`,
  );
  toolboxError.code = "ATTACHMENTS_TOO_LARGE";
  throw toolboxError;
}

export const estimateBase64Length = (metadataSize: number) => 4 * Math.ceil(metadataSize / 3) + 128;

export const estimateExecutionPayloadLength = (payload: Record<string, any>) =>
  payload.code.length +
  JSON.stringify(payload.params).length +
  payload.libraries.reduce(
    (accumulator: any, library: any) => accumulator + library.code.length + 3,
    0,
  );

export const getMaxInlinePayloadLength = ({ runsOnServer }: { runsOnServer: boolean }) =>
  (runsOnServer ? 100 * 1024 * 1024 : 256 * 1024 * 1024) - 4 * 1024 * 1024;

const WEB_PROTOCOLS = new Set(["http:", "https:"]);
export const ToolboxPayloads = (url: string) => {
  let parsedURL;
  try {
    parsedURL = new URL(url);
  } catch {
    return "[invalid URL]";
  }
  return WEB_PROTOCOLS.has(parsedURL.protocol)
    ? `${parsedURL.origin}${parsedURL.pathname}`
    : `[${parsedURL.protocol} URL]`;
};
