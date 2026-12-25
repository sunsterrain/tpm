import "./data/BuiltInPluginCatalog.jsx";
import "./ChatStorage.jsx";
import {
  TYPINGMIND_ATTACHMENT_TYPE,
  SYNC_FALLBACK_HEADER,
} from "./state/ApplicationConstants.jsx";
import Cookies from "js-cookie";
import { decodeJwt } from "jose";
import "./state/RuntimeEnvironment.jsx";
import "./state/SharedEnvironment.jsx";
const TOOLBOX_BUILTIN_LIBRARIES = [
  "papaparse",
  "xlsx",
  "lodash",
  "jszip",
  "pdf-lib",
  "docx",
  "pptxgenjs",
  "jimp",
  "ffmpeg",
];
const text =
  "Always try to reuse an existing session_id for related work. If the response says sessions are unavailable, each call starts fresh; include all required inputs in every call.";
const options = {
  type: "string",
  description: `${text} Omit when no suitable session exists. If SESSION_UNAVAILABLE or SESSION_UNSUPPORTED is returned, omit session_id and recreate required state.`,
};
const JS_SESSION_SOURCE = String.raw`
  const session = globalThis.__toolboxSession ||= {
    state: Object.create(null),
    libraries: new Map(),
    variables: [],
  };
`;
const JS_LIBRARY_LOADER_SOURCE = String.raw`
    let libraryOffset = 0;
    for (const library of resources.libraryEntries || []) {
      const source = (resources.libraryCode || '').slice(libraryOffset, libraryOffset + library.length);
      libraryOffset += library.length + '\n;\n'.length;
      if (session.libraries.has(library.hash)) continue;
      await (0, eval)(source + '\n//# sourceURL=toolbox-library-' + encodeURIComponent(library.name) + '.js');
      session.libraries.set(library.hash, library.name);
    }
`;
function wrapToolboxSession(describeToolboxSessionResult) {
  return `<TOOLBOX_SESSION>
${JSON.stringify(describeToolboxSessionResult)}
</TOOLBOX_SESSION>`;
}
function describeToolboxSession({ session, response, language }) {
  return session
    ? {
        id: session.id,
        variables: response?.variables || [],
        ...(language === "python"
          ? {
              packages: response?.packages || [],
            }
          : {
              libraries: response?.libraries || [],
            }),
        instructions:
          language === "python"
            ? `${text} Use toolbox_run_python; listed variables and loaded packages remain available. Declare any additional packages before code.`
            : `${text} Use toolbox_run_js; access saved variables through SESSION_STATE.`,
      }
    : {
        persistent: false,
        instructions:
          "Persistent sessions are unavailable. Each call starts fresh. Omit session_id; include all required attachments, libraries or packages, and code to recreate the state in every call.",
      };
}
const number = 2e4;
const OUTPUT_LIMIT_LABEL = `${number.toLocaleString("en-US")} characters`;
const OUTPUT_FILE_HINT = "Use output.file to hand over large data.";
const OUTPUT_LIMIT_NOTE = `Text output (returned values, printed text and logs together) is capped at ${OUTPUT_LIMIT_LABEL}: the start and the end are kept and the middle is cut. ${OUTPUT_FILE_HINT}`;
const isLowSurrogate = (match, charIndex) => {
  const charCode = match.charCodeAt(charIndex);
  return charCode >= 56320 && charCode <= 57343;
};
const truncateTextsToBudget = (items) => {
  if (
    items.reduce((accumulator, item) => accumulator + item.length, 0) <= number
  )
    return items;
  const map = new Map();
  let remainingBudget = number;
  const sorted = items
    .map((item, index) => index)
    .sort((left, right) => items[left].length - items[right].length);
  sorted.forEach((item, index) => {
    const fairShare = Math.floor(remainingBudget / (sorted.length - index));
    const textBudget = Math.min(items[item].length, fairShare);
    map.set(item, textBudget);
    remainingBudget -= textBudget;
  });
  return items.map((item, index) =>
    ((match, maxLength = number) => {
      if (typeof match != "string" || match.length <= maxLength) return match;
      let headLength = Math.floor(maxLength / 2);
      if (isLowSurrogate(match, headLength)) {
        headLength--;
      }
      let amount = match.length - (maxLength - headLength);
      if (isLowSurrogate(match, amount)) {
        amount++;
      }
      const cutLength = amount - headLength;
      return [
        match.slice(0, headLength),
        `[Toolbox cut ${cutLength.toLocaleString("en-US")} of ${match.length.toLocaleString("en-US")} characters from the middle of this output: text output is capped at ${OUTPUT_LIMIT_LABEL}. ${OUTPUT_FILE_HINT}]`,
        match.slice(amount),
      ].join("\n\n");
    })(item, map.get(index)),
  );
};
const Toolbox_W = (props) => {
  const filtered = props.filter((prop) => prop?.type === "text");
  const mapped = filtered.map((item) => String(item.text ?? ""));
  const truncateTextsToBudgetResult = truncateTextsToBudget(mapped);
  if (truncateTextsToBudgetResult === mapped) return props;
  const map = new Map(
    filtered.map((item, index) => [item, truncateTextsToBudgetResult[index]]),
  );
  return props.map((prop) => {
    const truncatedText = map.get(prop);
    return truncatedText === undefined || truncatedText === prop.text
      ? prop
      : {
          ...prop,
          text: truncatedText,
        };
  });
};
const TOOLBOX_RUN_JS_FUNCTION = {
  id: "toolbox_run_js",
  name: "Run JavaScript",
  openaiSpec: {
    name: "toolbox_run_js",
    strict: false,
    description: `
Run general-purpose JavaScript in Toolbox. Recommended for document generation, image processing, archives, and file creation.
Choose the runtime whose listed libraries best support the task. Prefer available libraries over reimplementing their functionality. Runtime recommendations are not restrictions.
${text}
Save reusable values in SESSION_STATE; ordinary const and let variables are local to each call.
Responses list saved variables and loaded libraries.
Select libraries with the libraries parameter: papaparse (Papa) for CSV/TSV, xlsx (XLSX) for spreadsheets,
lodash (_) for data transformations, jszip (JSZip) for ZIP archives, pdf-lib (PDFLib) for creating/editing PDFs,
docx (docx) for Word documents, pptxgenjs (PptxGenJS) for creating presentations, jimp (Jimp) for raster images, and ffmpeg for audio/video processing.
Selected libraries remain loaded in the session.
Omit libraries or pass [] when no additional libraries are needed.
Use the selected globals directly; no imports or package installation are needed.
This is a browser sandbox: use in-memory bytes and export through output.file, not filesystem or download helpers.
Keep Papa worker and download options disabled and check parse errors.
pdf-lib cannot extract text or render PDFs; standard PDF fonts have limited character support.
pptxgenjs cannot import existing presentations.
Jimp uses the v1 API: fromBuffer(bytes), resize({ w, h }), crop({ x, y, w, h }), and new Jimp({ width, height, color }).
Use getBuffer for image export; avoid filesystem paths, URL loading, and font downloads.
Use browser Canvas for text drawing and SVG/WebP decoding.
Selecting ffmpeg provides an already-loaded ffmpeg instance; do not call load() or terminate().
Write inputs with await ffmpeg.writeFile("input.mp4", new Uint8Array(await files[0].arrayBuffer())).
Run await ffmpeg.exec(["-i", "input.mp4", "output.mp3"], 60000); check the returned exit code is 0, then export await ffmpeg.readFile("output.mp3") through output.file.
For ffmpeg.ffprobe, write JSON metadata to a file with -o and validate that file; this build may return -1 even on success.
FFmpeg and its virtual files persist in the session; delete unneeded files with await ffmpeg.deleteFile(name).
Prefer short clips and small files; transcoding is CPU- and memory-intensive. All FFmpeg assets are bundled, so local-file processing works without network access.
Selected attachments are available in the files array as File objects, in the requested order, each with an additional
id property.
Read UTF-8 text with await files[0].text(), binary bytes with await files[0].arrayBuffer(), or raster images with await
createImageBitmap(files[0]).
For SVG, use new Image() with an image/svg+xml Blob URL created inside the sandbox, await image.decode(), and draw the
image onto a canvas; do not pass an SVG Blob to createImageBitmap.
Include the SVG namespace and explicit width/height in SVG markup.
Revoke the Blob URL after drawing.
Export PNG with await canvas.convertToBlob({ type: "image/png" }) on an OffscreenCanvas.
When network access is disabled, only blob: and data: image sources are allowed.
Return a value to produce text output; objects and arrays are serialized as JSON.
${OUTPUT_LIMIT_NOTE}
Create chat attachments with output.file({ filename, data, mimeType }); data accepts a string, Blob, File, ArrayBuffer,
or typed array.
Use a filename without paths. mimeType is optional and defaults to text/plain for strings, the Blob type when available,
or application/octet-stream.
Call output.file multiple times to create multiple files; you can also return text in the same run.
Network access is disabled by default and controlled by the Toolbox setting.
`
      .trim()
      .replace(/\n/g, " "),
    parameters: {
      type: "object",
      required: ["task_description", "code"],
      additionalProperties: false,
      properties: {
        task_description: {
          type: "string",
          description:
            'Describe what you are doing in 5 words or fewer, in the user\'s language, for the activity status. For example: "Creating the sales chart". Write this field first.',
        },
        session_id: options,
        code: {
          type: "string",
          description:
            "JavaScript async function body. Use return to provide the result. Await is supported. Example: return [1, 2, 3].reduce((sum, n) => sum + n, 0);",
        },
        libraries: {
          type: "array",
          items: {
            type: "string",
            enum: TOOLBOX_BUILTIN_LIBRARIES,
          },
          description:
            "Libraries required by this execution: papaparse exposes Papa, xlsx exposes XLSX, lodash exposes _, jszip exposes JSZip, pdf-lib exposes PDFLib, docx exposes docx, pptxgenjs exposes PptxGenJS, jimp exposes Jimp, and ffmpeg exposes a ready-to-use ffmpeg instance. Request libraries that are not yet loaded in the session. Previously loaded libraries remain available. Omit or pass [] when no additional libraries are needed.",
        },
        attachmentIDs: {
          type: "array",
          items: {
            type: TYPINGMIND_ATTACHMENT_TYPE,
          },
          description:
            "Optional attachment IDs to make available as files. Omit when no files are needed.",
        },
      },
    },
  },
  implementationType: "tm_internal",
  outputType: "respond_to_ai",
};
const TOOLBOX_RUN_JS_SOURCE = String.raw`async function toolbox_run_js({ code }, settings, resources = {}) {
${JS_SESSION_SOURCE}
  const getLibraries = () => [...new Set(session.libraries.values())]
    .filter(name => ${JSON.stringify(TOOLBOX_BUILTIN_LIBRARIES)}.includes(name));
  const getVariables = () => Object.entries(Object.getOwnPropertyDescriptors(session.state))
    .filter(([, descriptor]) => descriptor.enumerable)
    .map(([name, descriptor]) => {
      const value = descriptor.value;
      let type = typeof value;
      if (!('value' in descriptor)) type = 'accessor';
      else if (value === null) type = 'null';
      else if (Array.isArray(value)) type = 'Array';
      else if (type === 'object') type = 'Object';
      return { name, type };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  session.logs = [];
  session.outputFiles = [];
  const formatLogValue = value => {
    if (typeof value === 'string') return value;
    try { return JSON.stringify(value) ?? String(value); }
    catch {
      try { return String(value); }
      catch { return '[Unserializable value]'; }
    }
  };
  session.console ||= Object.assign(Object.create(console), Object.fromEntries(
    ['log', 'info', 'warn', 'error', 'debug'].map(method => [method, (...values) => {
      session.logs.push(values.map(formatLogValue).join(' '));
    }]),
  ));
  let stage = 'library initialization';
  try {
${JS_LIBRARY_LOADER_SOURCE}
    stage = 'attachment preparation';
    const files = (resources.attachments || []).map(({ id, name, type, url }) => {
      const [header, base64] = url.split(';base64,');
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
      const file = new File([bytes], name, { type: type || header.slice(5) || 'application/octet-stream' });
      Object.defineProperty(file, 'id', { value: id, enumerable: true });
      return file;
    });
    const output = session.output ||= {};
    Object.assign(output, {
      file({ filename, data, mimeType } = {}) {
        if (
          typeof filename !== 'string' ||
          !filename.trim() ||
          filename.trim() === '.' ||
          filename.trim() === '..' ||
          /[/\\\x00-\x1f\x7f]/.test(filename)
        ) {
          throw new Error('output.file requires a filename without paths or control characters.');
        }
        const isText = typeof data === 'string';
        if (
          !isText &&
          !(data instanceof Blob) &&
          !(data instanceof ArrayBuffer) &&
          !ArrayBuffer.isView(data)
        ) {
          throw new Error('output.file data must be a string, Blob, File, ArrayBuffer, or typed array.');
        }
        if (
          mimeType !== undefined &&
          (typeof mimeType !== 'string' || !mimeType.trim())
        ) {
          throw new Error('output.file mimeType must be a non-empty string.');
        }
        const type = mimeType?.trim() ||
          (isText ? 'text/plain' : data.type || 'application/octet-stream');
        session.outputFiles.push({
          filename: filename.trim(),
          mimeType: type,
          data: isText ? data : new Blob([data], { type }),
        });
      },
    });
    stage = 'code compilation';
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const execute = new AsyncFunction('files', 'output', 'SESSION_STATE', 'console', code + '\n//# sourceURL=toolbox-user.js');
    stage = 'code execution';
    const result = await execute(files, output, session.state, session.console);
    stage = 'output serialization';
    const content = [];
    if (session.logs.length) content.push({ type: 'text', text: session.logs.join('\n') });
    if (result !== undefined) {
      const text = typeof result === 'string' ? result : JSON.stringify(result);
      content.push({ type: 'text', text: text ?? 'Code completed without returning a value.' });
    }
    for (const { filename, mimeType, data } of session.outputFiles) {
      const resource = { uri: 'file:///' + encodeURIComponent(filename), mimeType };
      if (typeof data === 'string') {
        resource.text = data;
      } else {
        const bytes = new Uint8Array(await data.arrayBuffer());
        const chunks = [];
        for (let offset = 0; offset < bytes.length; offset += 0x8000) {
          chunks.push(String.fromCharCode.apply(null, bytes.subarray(offset, offset + 0x8000)));
        }
        resource.blob = btoa(chunks.join(''));
      }
      content.push({ type: 'resource', resource });
    }
    if (!content.length) {
      content.push({ type: 'text', text: 'Code completed without returning a value.' });
    }
    return { content, variables: getVariables(), libraries: getLibraries() };
  } catch (error) {
    const stack = typeof error?.stack === 'string' ? error.stack : '';
    const location = stack.match(/toolbox-user\.js:(\d+):(\d+)/);
    // Function constructors add two lines before the supplied body.
    return {
      variables: getVariables(),
      libraries: getLibraries(),
      error: {
        name: error?.name || 'Error',
        message: error?.message || String(error),
        stage,
        output: session.logs.join('\n'),
        ...(location ? {
          source: 'submitted code',
          line: Math.max(1, Number(location[1]) - 2),
          column: Number(location[2]),
        } : {}),
      },
    };
  }
}`;
const PYTHON_PACKAGES = [
  "numpy",
  "pandas",
  "matplotlib",
  "pillow",
  "seaborn",
  "plotly",
  "bokeh",
  "openpyxl",
  "pypdf2",
  "python-docx",
  "requests",
  "beautifulsoup4",
  "jinja2",
  "jsonschema",
];
const PYTHON_EXECUTE_SOURCE = String.raw`
async def _toolbox_execute(source, files_json, namespace, output_files):
    import base64
    import contextlib
    import io
    import json
    import traceback
    from types import SimpleNamespace
    from pyodide.code import eval_code_async

    output_files.clear()
    captured = io.StringIO()

    def output_file(filename, data, mime_type=None):
        if not isinstance(filename, str):
            raise TypeError("output.file requires a filename string.")
        filename = filename.strip()
        if (not filename or filename in (".", "..") or
                any(char in "/\\" or ord(char) < 32 or ord(char) == 127 for char in filename)):
            raise ValueError("output.file requires a filename without paths or control characters.")
        if mime_type is not None and (not isinstance(mime_type, str) or not mime_type.strip()):
            raise ValueError("output.file mime_type must be a non-empty string.")
        is_text = isinstance(data, str)
        if not is_text and not isinstance(data, (bytes, bytearray, memoryview)):
            raise TypeError("output.file data must be a string, bytes, bytearray, or memoryview.")
        from urllib.parse import quote
        resource = {
            "uri": "file:///" + quote(filename, safe=""),
            "mimeType": mime_type.strip() if mime_type else ("text/plain" if is_text else "application/octet-stream"),
        }
        if is_text:
            resource["text"] = data
        else:
            resource["blob"] = base64.b64encode(data).decode("ascii")
        output_files.append({"type": "resource", "resource": resource})

    namespace.update({
        "files": json.loads(files_json),
        "output": SimpleNamespace(file=output_file),
    })

    def list_variables():
        internal_names = {"__name__", "__builtins__", "files", "output"}
        return [
            {"name": name, "type": type(namespace[name]).__name__}
            for name in sorted(key for key in namespace if isinstance(key, str))
            if name not in internal_names
        ]
    try:
        with contextlib.redirect_stdout(captured), contextlib.redirect_stderr(captured):
            result = await eval_code_async(source, globals=namespace, filename="toolbox-user.py", dedent=False)
            if result is not None:
                print(result)
        content = []
        if captured.getvalue():
            content.append({"type": "text", "text": captured.getvalue()})
        content.extend(output_files)
        return json.dumps({
            "content": content or [{"type": "text", "text": "Code completed without returning a value."}],
            "variables": list_variables(),
        }, ensure_ascii=False)
    except BaseException as error:
        syntax_error = isinstance(error, SyntaxError) and error.filename == "toolbox-user.py"
        diagnostic = {
            "name": type(error).__name__,
            "message": str(error.msg) if syntax_error else str(error),
            "stage": "code compilation" if syntax_error else "code execution",
            "output": captured.getvalue(),
        }
        line = None
        column = None
        source_lines = source.splitlines()
        if syntax_error:
            line = error.lineno
            column = error.offset or 1
            if line and line <= len(source_lines):
                column = len(source_lines[line - 1][:column - 1].encode("utf-16-le")) // 2 + 1
        else:
            frames = [frame for frame in traceback.extract_tb(error.__traceback__) if frame.filename == "toolbox-user.py"]
            if frames:
                frame = frames[-1]
                line = frame.lineno
                prefix = source_lines[line - 1].encode("utf-8")[:frame.colno or 0].decode("utf-8", errors="ignore")
                column = len(prefix.encode("utf-16-le")) // 2 + 1
        if line:
            diagnostic.update(source="submitted code", line=line, column=column)
        return json.dumps({"error": diagnostic, "variables": list_variables()}, ensure_ascii=False)

if "_toolbox_namespace" not in globals():
    _toolbox_namespace = {"__name__": "__main__"}
    _toolbox_output_files = []

await _toolbox_execute(_toolbox_source, _toolbox_files_json, _toolbox_namespace, _toolbox_output_files)
`;
const TOOLBOX_RUN_PYTHON_TOOL = {
  id: "toolbox_run_python",
  name: "Run Python",
  openaiSpec: {
    name: "toolbox_run_python",
    strict: false,
    description: `
Run general-purpose Python in Toolbox. Recommended for data processing and analytics, including dataset cleaning, aggregation, statistics, and numerical calculations.
Choose the runtime whose listed libraries best support the task. Prefer available libraries over reimplementing their functionality. Runtime recommendations are not restrictions.
New sessions provide the Python standard library. Import its modules normally.
Load third-party dependencies through the required packages parameter before code runs.
Available packages: numpy for numerical arrays, pandas for tabular data analysis, matplotlib and seaborn for static charts,
plotly and bokeh for interactive HTML charts, pillow for images, openpyxl for Excel workbooks,
pypdf2 for reading and editing PDFs, python-docx for Word documents, requests for HTTP requests,
beautifulsoup4 for HTML parsing (from bs4 import BeautifulSoup), jinja2 for text/HTML templates, and jsonschema for JSON validation.
Dependencies load automatically, including NumPy, pandas, Matplotlib, and Pillow where required.
Write packages before code. For import pandas as pd, include "pandas" unless the session response already lists it as loaded.
Use packages: [] for standard-library-only code or when all required packages are already loaded in the session.
Then import the selected packages in code; loading a package does not create an import alias.
If an available package raises ModuleNotFoundError, retry in the same session with that package included in packages.
Other third-party packages and pip installation are unavailable.
For Matplotlib or seaborn charts, call matplotlib.use("Agg") before importing matplotlib.pyplot as plt or seaborn, and save figures to io.BytesIO.
Pass the buffer's getvalue() to output.file with a filename and MIME type; close figures with plt.close(fig).
For Plotly, export fig.to_html(include_plotlyjs=True, full_html=True). For Bokeh, use bokeh.embed.file_html with bokeh.resources.INLINE.
Export that HTML through output.file with MIME type text/html; avoid show() and CDN resources. Plotly static image export is unavailable.
For images, select pillow and import from PIL, for example from PIL import Image.
Save images to io.BytesIO with an explicit format, then export its getvalue() through output.file.
For pypdf2, import PdfReader and PdfWriter from PyPDF2. For python-docx, import Document from docx.
Save Excel, PDF, and Word documents to io.BytesIO and export its getvalue() through output.file.
For HTTP, select requests and import requests. Network access must be enabled; browser CORS rules apply. Use a timeout and call response.raise_for_status() before reading the response.
For HTML, use BeautifulSoup(markup, "html.parser").
${text}
Variables, imports, loaded packages, and virtual files persist in that session.
Responses list saved variables and loaded packages.
Attachments selected for the current call appear in the files list in the requested order as dictionaries with id, name, type, and path.
Their bytes are available in the virtual filesystem at files[0]["path"].
Read text with pathlib.Path(files[0]["path"]).read_text(), bytes with .read_bytes(), or CSV with
pd.read_csv(files[0]["path"]).
Use print() or a final expression for text output; values use their Python string representation.
${OUTPUT_LIMIT_NOTE}
Create chat attachments with output.file(filename, data, mime_type=None).
Data must be a string, bytes, bytearray, or memoryview; filenames must not contain paths.
Text defaults to text/plain and bytes to application/octet-stream.
For example, output.file("summary.csv", df.to_csv(index=False), "text/csv").
For a file written by a library, read its bytes and pass them to output.file.
Call output.file multiple times to create multiple files.
Only files passed to output.file become chat attachments.
Top-level await is supported, but top-level return is not.
Network access is disabled by default and controlled by the Toolbox setting.
`
      .trim()
      .replace(/\n/g, " "),
    parameters: {
      type: "object",
      required: ["task_description", "packages", "code"],
      additionalProperties: false,
      properties: {
        task_description: {
          type: "string",
          description:
            'Describe what you are doing in 5 words or fewer, in the user\'s language, for the activity status. For example: "Analyzing the sales data". Write this field first.',
        },
        session_id: options,
        packages: {
          type: "array",
          items: {
            type: "string",
            enum: PYTHON_PACKAGES,
          },
          description:
            "Required dependency list, loaded before code runs. Write this field before code. Choose numpy for arrays, pandas for tabular data, matplotlib or seaborn for static charts, plotly or bokeh for HTML charts, pillow for images (import PIL), openpyxl for Excel, pypdf2 for PDFs (import PyPDF2), python-docx for Word (import docx), requests for HTTP (requires network access), beautifulsoup4 for HTML (import bs4), jinja2 for templates, or jsonschema for JSON validation. Dependencies load automatically. Include each package the code needs unless the session response already lists it as loaded. Use [] for standard-library-only code or when all dependencies are already loaded.",
        },
        code: {
          type: "string",
          description:
            "Python source code. Declare dependencies in packages first, then import modules normally. Use print() or a final expression for text output. Top-level await is supported; top-level return is not.",
        },
        attachmentIDs: {
          type: "array",
          items: {
            type: TYPINGMIND_ATTACHMENT_TYPE,
          },
          description:
            "Optional attachment IDs to expose in this call's files list and the session's virtual filesystem. Previously loaded files remain accessible by their saved paths; omit this field when no new attachments are needed.",
        },
      },
    },
  },
  implementationType: "tm_internal",
  outputType: "respond_to_ai",
};
const TOOLBOX_RUN_PYTHON_SOURCE = String.raw`async function toolbox_run_python({ code, packages = [] }, settings, resources = {}) {
${JS_SESSION_SOURCE}
  let stage = 'library initialization';
  try {
${JS_LIBRARY_LOADER_SOURCE}
    const python = session.python ||= await ToolboxPythonRuntime.createRuntime({
      stdout: () => {},
      stderr: () => {},
    });
    if (packages.length) await python.loadPackage(packages);
    session.packages = new Set(Object.keys(python.loadedPackages).map(name => name.toLowerCase()).filter(name =>
      ${JSON.stringify(PYTHON_PACKAGES)}.includes(name)));
    stage = 'attachment preparation';
    const files = (resources.attachments || []).map(({ id, name, type, url }) => {
      const [header, base64] = url.split(';base64,');
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
      const filename = name.replace(/[/\\\x00-\x1f\x7f]/g, '_');
      const directory = '/input/attachment-' + encodeURIComponent(id);
      const path = directory + '/' + (filename === '.' || filename === '..' || !filename ? 'attachment' : filename);
      python.FS.mkdirTree(directory);
      python.FS.writeFile(path, bytes);
      return { id, name, type: type || header.slice(5), path };
    });
    python.globals.set('_toolbox_source', code);
    python.globals.set('_toolbox_files_json', JSON.stringify(files));
    stage = 'code execution';
    const serialized = await python.runPythonAsync(${JSON.stringify(PYTHON_EXECUTE_SOURCE)});
    const result = JSON.parse(serialized);
    session.variables = result.variables;
    return { ...result, packages: [...session.packages] };
  } catch (error) {
    return {
      variables: session.variables,
      packages: [...(session.packages || [])],
      error: { name: error?.name || 'Error', message: error?.message || String(error), stage },
    };
  }
}`;
import { handleCodeFunctionBody } from "./ToolboxParts/handleCodeFunctionBody.jsx";
function handleCodeLine({ code, line, column }) {
  const parts = code.split(/\r\n|[\r\n\u2028\u2029]/);
  const firstLine = Math.max(0, line - 2);
  return parts
    .slice(firstLine, line + 1)
    .flatMap((part, index) => {
      const amount = firstLine + index + 1;
      const sliceStart = amount === line ? Math.max(0, column - 101) : 0;
      const list = `${amount} | ${sliceStart ? "…" : ""}`;
      const lineText = `${list}${part.slice(sliceStart, sliceStart + 300)}${part.length > sliceStart + 300 ? "…" : ""}`;
      return amount === line
        ? [
            lineText,
            " ".repeat(list.length) +
              part.slice(sliceStart, column - 1).replace(/[^\t]/g, " ") +
              "^",
          ]
        : [lineText];
    })
    .join("\n");
}
import { formatExecutionError as ErrorCodeView } from "./ToolboxParts/formatExecutionError.jsx";
const TOOLBOX_PLUGIN = {
  uuid: "43999a74-c4df-4e64-a1ea-c16d22b7a607",
  id: "toolbox_run_js",
  title: "Toolbox",
  overviewMarkdown: `### TypingMind Toolbox

A powerful toolbox for everyday tasks.

Toolbox gives your AI the tools to work with files, analyze data, and create documents, media, and visualizations.

**Personal use:** Runs privately in your browser. No server required. Free with TypingMind.

**Organizations:** Included in TypingMind. Runs in your organization's server sandbox.

- **Documents & PDFs** — Work with Word documents, Excel spreadsheets, PowerPoint presentations, and PDFs.
- **CSV, JSON & XML files** — Read, transform, and create structured data files.
- **Images, video & audio** — Process PNG, JPG, and GIF images; edit and convert video and audio with FFmpeg.
- **Data analysis tools** — Analyze data with pandas and NumPy, plot with Matplotlib, and run SQL queries with SQLite.
- **Visualizations & reports** — Create interactive charts and HTML reports with Plotly, Bokeh, and Jinja2.
- **Python & JavaScript runtimes** — Run code for calculations, automation, and file creation.

Network access is disabled by default.`,
  authenticationType: "AUTH_TYPE_NONE",
  turnedOnByDefault: true,
  userSettings: [
    {
      name: "networkAccess",
      label: "Network access",
      type: "enum",
      values: ["Disabled", "Enabled"],
      defaultValue: "Disabled",
      description:
        "Allow Toolbox to make network requests. Disabled by default.",
    },
  ],
  pluginFunctions: [TOOLBOX_RUN_JS_FUNCTION, TOOLBOX_RUN_PYTHON_TOOL],
  system: true,
  internalPlugin: true,
};
const MCP_CREDENTIAL_FIELDS = [
  {
    name: "MCP_CONNECTOR_URL",
    type: "text",
  },
  {
    name: "MCP_CONNECTOR_AUTH_TOKEN",
    type: "password",
  },
  {
    name: "OAUTH_PLUGIN_ACCESS_TOKEN",
    type: "password",
  },
];
const PLUGIN_OAUTH_CREDENTIAL_FIELDS = [
  {
    name: "PLUGIN_OAUTH_CLIENT_ID",
    type: "text",
  },
  {
    name: "PLUGIN_OAUTH_CLIENT_SECRET",
    type: "password",
  },
];
const resolveVariableDefaults = (pluginSettingValues, userSettings = []) => {
  const result = {};
  const mapped = PLUGIN_OAUTH_CREDENTIAL_FIELDS.map((item) => item.name);
  for (const item of [...(userSettings || []), ...MCP_CREDENTIAL_FIELDS].filter(
    (field) => !mapped.includes(field?.name),
  )) {
    if (
      item.name in pluginSettingValues &&
      pluginSettingValues[item.name] !== ""
    ) {
      result[item.name] = pluginSettingValues[item.name];
    } else if ("defaultValue" in item) {
      result[item.name] = item.defaultValue;
    } else if (item.type === "enum") {
      result[item.name] = item.values?.[0];
    } else if (item.type === "number") {
      result[item.name] = 0;
    } else if (item.type === "text" || item.type === "password") {
      result[item.name] = "";
    }
  }
  return result;
};
const getPasswordVariableNames = (userSettings = []) =>
  [...(userSettings || []), ...MCP_CREDENTIAL_FIELDS]
    .filter((item) => item?.type === "password")
    .map((item) => item.name);
const MASKED_SECRET_PREFIX = "__TM_MASKED_SECRET__";
const maskSecret = (secret) => {
  if (!secret) return secret;
  const StringResult = String(secret);
  return (
    MASKED_SECRET_PREFIX +
    (StringResult.length > 3 ? StringResult.slice(-3) : "")
  );
};
const isMaskedSecret = (lastSentValue) =>
  typeof lastSentValue == "string" &&
  lastSentValue.startsWith(MASKED_SECRET_PREFIX);
new Set(PLUGIN_OAUTH_CREDENTIAL_FIELDS.map((item) => item.name));
const getMaskedSecretSuffix = (lastSentValue) =>
  isMaskedSecret(lastSentValue)
    ? lastSentValue.slice(MASKED_SECRET_PREFIX.length)
    : "";
const decodeJwtOrNull = (cloudToken) => {
  if (!cloudToken) return null;
  try {
    return decodeJwt(cloudToken);
  } catch {
    return null;
  }
};
const clampPercent = (percent) => {
  const NumberResult = Number(percent);
  return Number.isFinite(NumberResult)
    ? Math.min(100, Math.max(0, NumberResult))
    : 0;
};
const readCloudUserFromCookie = (cookieName) => {
  const cloudToken = Cookies.get(cookieName);
  if (!cloudToken) return null;
  const user = decodeJwtOrNull(cloudToken)?.user;
  return user?.id ? user : null;
};
const isAnonymousCloudUser = () =>
  readCloudUserFromCookie("typingmindcloud_token")?.externalUserID ===
  "anonymous";
import { readOVERRIDESYNCENDPOINT } from "./ToolboxParts/readOVERRIDESYNCENDPOINT.jsx";
const getOverrideSyncEndpoint = () => readOVERRIDESYNCENDPOINT().endpoint;
const set = new Set([502, 503, 504]);
let connectionAttempt = 0;
class RequestFailureError extends Error {
  constructor(reason) {
    super(reason);
    this.reason = reason;
  }
}
const pingMcpServer = async (endpoint) => {
  const abortController = new AbortController();
  const setTimeoutResult = setTimeout(() => abortController.abort(), 5e3);
  try {
    const response = await fetch(endpoint + "/api/ping", {
      cache: "no-store",
      signal: abortController.signal,
    });
    response.body?.cancel().catch(() => {});
    return response.ok;
  } catch (error) {
    return false;
  } finally {
    clearTimeout(setTimeoutResult);
  }
};
const fetchSyncFallback = ({ path, init, reason }) => {
  const headers = new Headers(init.headers);
  headers.set(SYNC_FALLBACK_HEADER, reason);
  return fetch(path, {
    ...init,
    headers,
  });
};
const fetchSyncEndpoint = async ({ path, init = {} }) => {
  let reason;
  const { endpoint, canFallBack } = readOVERRIDESYNCENDPOINT();
  if (!canFallBack) return fetch(endpoint + path, init);
  if (Date.now() < connectionAttempt)
    return fetchSyncFallback({
      path,
      init,
      reason: "remembered",
    });
  try {
    const response = await (({ endpoint, path, init }) =>
      new Promise((resolve, reject) => {
        const abortController = new AbortController();
        const signal = init.signal;
        let isSettled = false;
        let timer = null;
        let timer2 = null;
        const settle = (reject, requestFailureError) => {
          if (!isSettled) {
            isSettled = true;
            clearTimeout(timer);
            clearTimeout(timer2);
            signal?.removeEventListener("abort", handleEvent);
            reject(requestFailureError);
          }
        };
        function handleEvent() {
          abortController.abort(signal.reason);
        }
        if (signal?.aborted) {
          abortController.abort(signal.reason);
        } else {
          signal?.addEventListener("abort", handleEvent);
        }
        const handleAbortAbortController = (settleReason) => {
          settle(reject, new RequestFailureError(settleReason));
          abortController.abort();
        };
        const schedulePing = () => {
          timer = setTimeout(async () => {
            const pingMcpServerResult = await pingMcpServer(endpoint);
            if (!isSettled) {
              if (pingMcpServerResult) {
                schedulePing();
                return;
              }
              handleAbortAbortController("timeout");
            }
          }, 2e4);
        };
        schedulePing();
        timer2 = setTimeout(() => handleAbortAbortController("max_wait"), 6e5);
        fetch(endpoint + path, {
          ...init,
          signal: abortController.signal,
        }).then(
          (result) => settle(resolve, result),
          (error) => settle(reject, error),
        );
      }))({
      endpoint,
      path,
      init,
    });
    if (!set.has(response.status)) return response;
    reason = `status_${response.status}`;
    response.body?.cancel().catch(() => {});
  } catch (error) {
    if (error instanceof RequestFailureError) reason = error.reason;
    else if (error instanceof TypeError) reason = "network";
    else throw error;
  }
  connectionAttempt = Date.now() + 3e5;
  console.warn(
    `Sync host ${endpoint} failed (${reason}): using the current origin for 5 minutes`,
  );
  return fetchSyncFallback({
    path,
    init,
    reason,
  });
};
function rotateRight(word, bits) {
  return (word << bits) | (word >>> (32 - bits));
}
const Toolbox = class {
  constructor() {
    this.ids = [];
  }
  addItemID(id) {
    this.ids.push(id);
  }
  getShortIDs() {
    return this.ids.filter(Boolean).map((id) => id.substring(0, 18));
  }
  getChecksum() {
    return this.getShortIDs().sort().join("\n");
  }
  getChecksumDiff(previousChecksum) {
    const parts = previousChecksum.split("\n");
    const items = this.getShortIDs();
    return {
      extra: items.filter((item) => !parts.includes(item)),
      missing: parts.filter((part) => !items.includes(part)),
    };
  }
};
export {
  handleCodeLine,
  truncateTextsToBudget,
  isAnonymousCloudUser as A,
  readCloudUserFromCookie,
  clampPercent,
};
export { TOOLBOX_BUILTIN_LIBRARIES };
export { describeToolboxSession, wrapToolboxSession };
export { Toolbox_W };
export { TOOLBOX_RUN_JS_SOURCE };
export { TOOLBOX_RUN_PYTHON_TOOL, TOOLBOX_RUN_PYTHON_SOURCE };
export { handleCodeFunctionBody };
export { ErrorCodeView };
export { resolveVariableDefaults, getPasswordVariableNames };
export { isAnonymousCloudUser, getOverrideSyncEndpoint };
export { fetchSyncEndpoint };
export { Toolbox };
export { TOOLBOX_PLUGIN };
export { decodeJwtOrNull };
export { TOOLBOX_RUN_JS_FUNCTION };
export { PYTHON_PACKAGES };
export { isMaskedSecret };
export { getMaskedSecretSuffix };
