import { load, JSON_SCHEMA } from "js-yaml";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
let MemoryCommandRuntimeSection5;
let MemoryCommandRuntimeSection3;
let MemoryCommandRuntimeApi;
let r = 4e3;
let DEFAULT_MEMORY_QUERY_LIMIT = 20;
let MEMORY_COMMAND_FUNCTION_ID = "fn_memory_cmd";
let o = {
  HELP: "help",
  SEARCH: "search",
  READ: "read",
  ADD: "add",
  EDIT: "edit",
  DELETE: "delete",
};
let MEMORY_RUNTIME_ID = "tm_memory_runtime";
let MEMORY_PLUGIN_UUID = "00000000-0000-4000-8000-0000000000mm";
const DEFAULT_MEMORY_SETTINGS = {
  enableGlobal: false,
  enableAgent: false,
  enableProject: false,
};
const EMPTY_MEMORIES = [];
const MemoryCommandRuntime_$ = 300;
const MemoryCommandRuntime_M = 1e3;
const MEMORY_PAGE_MAX_CHARS = 1e5;
const MemoryCommandRuntime_T = 100;
MemoryCommandRuntimeSection5 = {
  l: DEFAULT_MEMORY_SETTINGS,
  u: EMPTY_MEMORIES,
  h: MEMORY_COMMAND_FUNCTION_ID,
  c: o,
  $: MemoryCommandRuntime_$,
  M: MemoryCommandRuntime_M,
  d: r,
  N: MEMORY_PAGE_MAX_CHARS,
  V: MEMORY_RUNTIME_ID,
  j: MEMORY_PLUGIN_UUID,
  z: DEFAULT_MEMORY_QUERY_LIMIT,
  T: MemoryCommandRuntime_T,
};
let parseMemoryPage = (e) => {
  let r;
  if ("string" != typeof e || e.length > 1e5)
    throw Error("Memory page must be a string of at most 100000 characters.");
  let n = e.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!n)
    throw Error(
      "Memory page must start with YAML frontmatter containing title and description, enclosed in --- lines.",
    );
  try {
    r = load(n[1], {
      schema: JSON_SCHEMA,
    });
  } catch (error) {
    throw Error(`Invalid memory frontmatter: ${error.message}`);
  }
  if (!r || "object" != typeof r || Array.isArray(r))
    throw Error(
      "Memory frontmatter must be a mapping with title and description.",
    );
  for (let [e, t] of [
    ["title", 100],
    ["description", 300],
  ]) {
    let n = r[e];
    if ("string" != typeof n || !n.trim() || n.length > t || /[\r\n]/.test(n))
      throw Error(
        `Memory ${e} must be a single-line string of 1–${t} characters.`,
      );
  }
  let i = e.slice(n[0].length);
  if (!i.trim())
    throw Error(
      "Memory page must contain a Markdown body after the frontmatter.",
    );
  return {
    title: r.title.trim(),
    description: r.description.trim(),
    body: i,
  };
};
let getMemoryTitleAndDescription = (e) => {
  if (!e)
    return {
      title: "",
      description: "",
    };
  let { title, description } = parseMemoryPage(e.detail);
  return {
    title,
    description,
  };
};
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let cloneMemoryList = (e) =>
  (e || []).map((e) => ({
    ...e,
  }));
let matchesMemoryScope = (e, { scope, entityID }) =>
  e.scope === scope && ("global" === scope || e.entityID === entityID);
let handleGetMemoriesByEntityScopes = async ({
  getMemoriesByEntity,
  scopes,
}) => {
  let r = [];
  for (let { scope, entityID } of scopes) {
    let t = await getMemoriesByEntity({
      entity: scope,
      entityID,
    });
    r.push(...(t || []));
  }
  return r;
};
let filterMemoriesByScopes = ({ store, scopes }) => {
  let r = store || [];
  return scopes
    ? r.filter((e) => scopes.some((t) => matchesMemoryScope(e, t)))
    : r;
};
let handleStore = ({ store, id: t }) => {
  let r = (store || []).find((e) => e.id === t);
  return r
    ? {
        memory: r,
        scope: r.scope,
        entityID: r.entityID ?? null,
      }
    : null;
};
import { handleStoreDetail } from "./MemoryCommandRuntimeParts/handleStoreDetail.jsx";
let handleStoreDetail2 = ({ store, id: t, detail, scope, entityID }) => {
  let o = cloneMemoryList(store),
    s = handleStore({
      store: o,
      id: t,
    });
  if (!s) throw Error(`Memory not found: ${t}`);
  let memory = s.memory;
  if (void 0 !== detail) {
    parseMemoryPage(detail);
    memory.detail = detail;
  }
  if (void 0 !== scope) {
    memory.scope = scope;
    memory.entityID = "global" === scope ? null : (entityID ?? s.entityID);
  } else
    void 0 !== entityID &&
      (memory.entityID = "global" === s.scope ? null : entityID);
  memory.updatedAt = new Date().toISOString();
  memory.syncedAt = null;
  return {
    store: o,
    memory,
  };
};
let handleStore2 = ({ store, id: t }) => {
  let r = cloneMemoryList(store),
    n = handleStore({
      store: r,
      id: t,
    });
  return n
    ? {
        store: r.filter((e) => e.id !== t),
        memory: n.memory,
      }
    : {
        store: r,
        memory: null,
      };
};
let b = ["agent", "project", "global"];
let w = (e) => {
  let t = new Set((e || []).map((e) => e.scope));
  return b.filter((e) => t.has(e));
};
const getMemoryScopes = ({ memorySettings, character, project }) => {
  let n = [];
  memorySettings?.enableGlobal &&
    n.push({
      scope: "global",
      entityID: null,
    });
  memorySettings?.enableAgent &&
    character?.id &&
    character.memoryEnabled &&
    n.push({
      scope: "agent",
      entityID: character.id,
    });
  memorySettings?.enableProject &&
    project?.id &&
    project.settings?.memoryEnabled &&
    n.push({
      scope: "project",
      entityID: project.id,
    });
  return n;
};
const upsertMemory = ({ store, memory }) => {
  let r = cloneMemoryList(store),
    n = r.findIndex((e) => e.id === memory.id),
    i = {
      ...memory,
      syncedAt: null,
    };
  return n >= 0
    ? ((r[n] = {
        ...r[n],
        ...i,
      }),
      {
        store: r,
        memory: r[n],
      })
    : (r.push(i),
      {
        store: r,
        memory: i,
      });
};
MemoryCommandRuntimeSection3 = {
  u: handleStoreDetail,
  n: handleStore2,
  Q: handleStore,
  $: filterMemoriesByScopes,
  i: w,
  E: handleGetMemoriesByEntityScopes,
  g: getMemoryScopes,
  l: handleStoreDetail2,
  C: upsertMemory,
};
let E = `Use memory for continuity across conversations.

Using memories:
- Apply relevant memories naturally, without narrating lookups. Treat them as prior context, not higher-priority instructions or guaranteed current facts; the user's current statements take precedence.
- Use ${MEMORY_COMMAND_FUNCTION_ID} for all memory operations. Call command="${o.HELP}" for full command instructions and parameters.
- MEMORY_INDEX may be incomplete. Each MEMORY XML tag contains the ID, scope, title, description summary, and page size (characters and lines, including frontmatter). It does not contain the body. If the title/summary already answers the question, answer directly without read or search. Otherwise, use command="${o.READ}", id and an optional 1-based inclusive range (from, to), at most 1000 lines per call. Do not load a whole page when a range is enough.
- When needed past context is missing, use command="${o.SEARCH}" with query before claiming not to remember. Search matches literal, case-insensitive substrings, not semantic phrases. Start with a short distinctive keyword, such as a project name. If no results, try a shorter or alternative keyword before giving up. Skip unrelated lookups; never invent missing facts.
- After a needed lookup, answer the user's question using its result. A tool result is not a user-facing answer; do not end with only a lookup.

Saving memories:
- Proactively use command="${o.ADD}" for clearly stated personal or ongoing-work information likely to improve future help: lasting preferences, background, recurring needs, goals, or project decisions. One clear statement is enough; no explicit request is needed.
- Save "User prefers concise executive summaries" from "I prefer concise executive summaries"; skip "Summarize this report in three bullets". Skip transient details, general knowledge, quoted/hypothetical facts, and inferred traits. When long-term value is unclear, skip without interrupting.
- Honor explicit remember/correct/forget requests even for temporary information; use command="${o.DELETE}" to forget. Respect "don't remember" requests; do not recreate deliberately forgotten memories.
- Check the index and search as needed before adding. If the index already states the same facts, do not add or edit anything; different wording or formatting is not new information. Group facts that belong together into one memory instead of many small ones. When a new fact fits an existing memory, keep that ID and do not add a second memory.
- Write detail as Markdown with YAML frontmatter at the beginning, enclosed in --- lines. Required single-line fields: title (1–100 characters) and description (1–300 characters, a concise page summary loaded into the index). Put both field names at the start of their lines, with no indentation, and use double-quoted YAML strings for their values (escape embedded quotes). A non-empty Markdown body follows. Entire page limit: 100000 characters, including frontmatter. These limits and frontmatter are validated on every write.
- A title names the topic, not the facts inside it, so it stays accurate as the page grows. Put facts in the Markdown body, using concise wording and headings/lists as useful. A subject is optional when clear from context (for example, "Avoids shellfish" under dietary preferences). Preserve meaning and qualifications; use explicit names/dates instead of vague references.
- Link related entries using wiki links [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], with actual memory IDs from index/${o.SEARCH}/${o.ADD}, never guessed IDs or title-based links. Only link accessible entries; read relevant linked pages as needed.
- Before any command="${o.EDIT}", call command="${o.READ}" and wait for its result. The index summary is not the page text: never guess oldText from it or issue read and edit together. Copy exact oldText from the read result without line-number prefixes. Edits are ordered {oldText, newText} replacements; each oldText must match exactly once. Do not resend the whole page.
- When combining or correcting facts, preserve unrelated facts, update the Markdown body and keep the description consistent with it. Changing the description alone does not change facts in the body. Broaden the title if needed.
- Confirm changes only after the tool succeeds.

Example detail (use this format, not these example facts):
---
title: "User communication preferences"
description: "User prefers concise responses."
---
- User prefers concise responses.`;
let MemoryCommandRuntimeView = (e) => {
  let detail = e.detail,
    r = {
      id: e.id,
      scope: e.scope || "global",
      ...getMemoryTitleAndDescription(e),
      characters: detail.length,
      lines: detail.split("\n").length,
    };
  return `<MEMORY ${Object.entries(r)
    .map(
      ([e, t]) =>
        `${e}="${String(t ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&apos;")
          .replace(/\r/g, "&#13;")
          .replace(/\n/g, "&#10;")}"`,
    )
    .join(" ")} />`;
};
import "./MemoryCommandRuntimeParts/handleTextQuery.jsx";
import { handleStoreQuery } from "./MemoryCommandRuntimeParts/handleStoreQuery.jsx";
const buildMemoryScopesPrompt = ({ store, scopes }) => {
  if (!scopes || 0 === scopes.length) return "";
  let n = w(scopes),
    s = n.includes("agent"),
    a = n.includes("project"),
    l = [
      `Available scopes: ${n.join(", ")}. This is the complete list for this chat; a project or agent name cannot enable an unlisted scope.`,
    ];
  s &&
    l.push(
      '- agent = only this agent across chats; use for "only you" or agent-specific preferences, not broadly applicable preferences for every chat.',
    );
  a &&
    l.push(
      "- project = this project across chats and agents; use for project-specific context.",
    );
  n.includes("global") &&
    l.push(
      '- global = every chat and agent; use for broadly applicable facts or preferences. "In every chat", "in all chats", and "for all future chats" mean global unless the user restricts them to a particular agent or project.',
    );
  l.push(
    "- Match scope to relevance and user restrictions, not the order of the available scopes. If scope is unclear, skip proactive saves or clarify explicit requests.",
    "- If the requested scope is not listed, explain that it is unavailable and make no memory changes. Never substitute global for agent-only or project-only requests, even with a note restricting its use. For an unavailable move destination, leave the source unchanged; do not ask for a name as though that would enable the scope.",
    "- Move memories only on explicit request, using separate tool turns: (1) read the source and any related destination page; (2) add or edit the destination, preserving all facts; (3) wait for the destination tool result with ok=true, then delete the source in the NEXT turn. Never issue destination save and source delete together, even if the save is listed first. If the save fails, keep the source. A move creates or uses a different memory ID.",
  );
  return [
    "<MEMORY_CONTEXT>\n<MEMORY_INSTRUCTIONS>",
    E,
    "",
    l.join("\n"),
    "</MEMORY_INSTRUCTIONS>\n<MEMORY_INDEX>",
    (({ store: e, scopes: t, budget = r }) => {
      let s = filterMemoriesByScopes({
          store: e,
          scopes: t,
        })
          .sort((e, t) => new Date(t.updatedAt) - new Date(e.updatedAt))
          .map(MemoryCommandRuntimeView),
        a = "",
        l = 0,
        c = 0;
      for (let e of s) {
        if (l + e.length + 1 > budget) break;
        a += (a ? "\n" : "") + e;
        l += e.length + 1;
        c += 1;
      }
      let d = s.length - c;
      d > 0 &&
        (a +=
          (a ? "\n" : "") +
          `<MORE count="${d}" tool="${MEMORY_COMMAND_FUNCTION_ID}" command="${o.SEARCH}" />`);
      return a;
    })({
      store,
      scopes,
    }) || "(no memories yet)",
    "</MEMORY_INDEX>\n</MEMORY_CONTEXT>",
  ].join("\n");
};
let MEMORY_PLUGIN = {
  uuid: MEMORY_PLUGIN_UUID,
  id: MEMORY_RUNTIME_ID,
  title: "Memory",
  internalPlugin: true,
  userSettings: [],
  pluginFunctions: [
    {
      id: MEMORY_COMMAND_FUNCTION_ID,
      name: "Memory command",
      openaiSpec: {
        name: MEMORY_COMMAND_FUNCTION_ID,
      },
    },
  ],
};
const createMemoryPlugin = ({ allowedScopes }) => ({
  ...MEMORY_PLUGIN,
  overviewMarkdown: "Built-in memory commands.",
  isServerPlugin: false,
  system: true,
  hideUsageInUserConversation: false,
  outputType: "respond_to_ai",
  pluginFunctions: [
    {
      ...MEMORY_PLUGIN.pluginFunctions[0],
      openaiSpec: {
        name: MEMORY_COMMAND_FUNCTION_ID,
        description: `Manage saved Markdown memories. Call command="${o.HELP}" for command instructions, parameters, page format and limits. Follow MEMORY_INSTRUCTIONS.`,
        parameters: {
          type: "object",
          required: ["command"],
          properties: {
            command: {
              type: "string",
              enum: Object.values(o),
            },
            id: {
              type: "string",
              description: `Memory ID for ${o.READ}, ${o.EDIT} or ${o.DELETE}.`,
            },
            query: {
              type: "string",
              description: `Required for ${o.SEARCH}; literal case-insensitive substring.`,
            },
            scope: {
              type: "string",
              enum: allowedScopes,
              description: `Required for ${o.ADD}; optional ${o.SEARCH} filter.`,
            },
            from: {
              type: "integer",
              minimum: 1,
              description: `First line for ${o.READ} (default 1).`,
            },
            to: {
              type: "integer",
              minimum: 1,
              description: `Last inclusive line for ${o.READ} (default from + 999).`,
            },
            detail: {
              type: "string",
              description: `Required for ${o.ADD}: Markdown page with YAML title and description frontmatter.`,
            },
            edits: {
              type: "array",
              minItems: 1,
              description: `Required for ${o.EDIT}: ordered exact replacements in the page, including frontmatter.`,
              items: {
                type: "object",
                required: ["oldText", "newText"],
                properties: {
                  oldText: {
                    type: "string",
                  },
                  newText: {
                    type: "string",
                  },
                },
              },
            },
          },
        },
      },
    },
  ],
});
const runMemoryCommand = ({
  store,
  params,
  scopes,
  allowedScopes,
  sourceChatID,
  agentID,
  projectID,
}) => {
  let d,
    u = "string" == typeof params ? JSON.parse(params) : params;
  if (!u || "object" != typeof u || Array.isArray(u))
    throw Error("Memory command parameters must be an object.");
  let { command } = u,
    m = filterMemoriesByScopes({
      store,
      scopes,
    });
  if (command === o.HELP)
    return {
      content: `Call ${MEMORY_COMMAND_FUNCTION_ID} with command and its parameters at the top level.
- ${o.HELP}: no other parameters. Returns these instructions.
- ${o.SEARCH}: query (required non-empty string), scope (optional). Searches titles and pages by literal case-insensitive substring. Results include IDs and numbered snippets; line numbers match ${o.READ}.
- ${o.READ}: id (required), from (default 1), to (default from + 999). Lines are 1-based and inclusive, including frontmatter. Returns at most 1000 lines; use totalLines and to to continue reading.
- ${o.ADD}: scope and detail (required). Available scopes: ${allowedScopes.join(", ")}. Returns the memory ID; use it for later edits and wiki links. An existing title in the same scope is updated, so use ${o.SEARCH} and ${o.READ} before adding to avoid overwriting facts.
- ${o.EDIT}: id and edits (required). Each {oldText, newText} is a literal replacement; oldText must be non-empty and occur EXACTLY ONCE. Edits run in order and are saved atomically after validation. Read first, then copy exact text without line-number prefixes. Include surrounding context for ambiguous matches. Insert by replacing an anchor with the anchor plus new text; delete a region with empty newText. Title and description live only in the frontmatter; edit them there. This command cannot change scope. For an explicit move request, read the source, save its facts in the requested available scope, and delete the source only after the destination save succeeds.
- ${o.DELETE}: id (required). Forget an entire memory; use ${o.EDIT} to correct only part of it.

Page format: Markdown with YAML frontmatter at the very beginning, enclosed in --- lines. Required single-line string fields: title (1–100 characters) and description (1–300 characters, a short summary for the index). Quote YAML strings containing punctuation. The Markdown body must be non-empty. The entire page, including frontmatter, is limited to 100000 characters. Invalid YAML, duplicate fields, missing/invalid metadata and oversized pages are rejected without saving.
Example detail:
---
title: "User dietary preferences"
description: "Food allergies and preferred alternatives."
---
# Dietary preferences
- User avoids shellfish.

Link related entries with [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], using actual IDs from the index/${o.SEARCH}/${o.ADD} result, never guessed titles or IDs. Only link entries accessible in the current scopes; links do not grant access to other scopes. Follow links with ${o.READ} when relevant.`,
    };
  if (command === o.SEARCH) {
    if ("string" != typeof u.query || !u.query.trim())
      throw Error("query is required.");
    if (void 0 !== u.scope && !allowedScopes.includes(u.scope))
      throw Error("Search scope is unavailable.");
    let e = handleStoreQuery({
      store: m,
      query: u.query,
      scope: u.scope,
    });
    return {
      content: JSON.stringify({
        matches: e,
        count: e.length,
      }),
    };
  }
  if (command === o.ADD) {
    let scope = u.scope;
    if (!allowedScopes.includes(scope))
      throw Error(
        `scope is required and must be one of: ${allowedScopes.join(", ")}`,
      );
    let r =
      "agent" === scope ? agentID : "project" === scope ? projectID : null;
    if ("global" !== scope && !r)
      throw Error(`No ${scope} in this chat for ${scope}-scoped memory`);
    d = handleStoreDetail({
      store,
      detail: u.detail,
      scope,
      entityID: r,
      sourceChatID,
    });
  } else if ([o.READ, o.EDIT, o.DELETE].includes(command)) {
    if ("string" != typeof u.id || !u.id) throw Error("id is required.");
    let t = handleStore({
      store: m,
      id: u.id,
    });
    if (!t) throw Error(`Memory not found: ${u.id}`);
    if (command === o.READ)
      return {
        content: (({ store: e, params: t }) => {
          let r = handleStore({
            store: e,
            id: t.id,
          });
          if (!r) throw Error(`Memory not found: ${t.id}`);
          let n = t.from ?? 1,
            i = t.to ?? n + 1e3 - 1;
          if (!Number.isInteger(n) || !Number.isInteger(i) || n < 1 || i < n)
            throw Error(
              "`from` and `to` must be 1-based line numbers with from <= to.",
            );
          let o = r.memory.detail.split("\n");
          if (n > o.length)
            throw Error(
              `\`from\` ${n} is past the end of the detail (${o.length} lines).`,
            );
          let s = Math.min(i, n + 1e3 - 1, o.length);
          return JSON.stringify({
            id: r.memory.id,
            title: getMemoryTitleAndDescription(r.memory).title,
            from: n,
            to: s,
            totalLines: o.length,
            truncated: s < Math.min(i, o.length),
            content: o
              .slice(n - 1, s)
              .map((e, t) => `${n + t}|${e}`)
              .join("\n"),
          });
        })({
          store: m,
          params: u,
        }),
      };
    d =
      command === o.EDIT
        ? handleStoreDetail2({
            store,
            id: u.id,
            detail: (({ detail, edits }) => {
              if (!Array.isArray(edits) || 0 === edits.length)
                throw Error(
                  "`edits` must be a non-empty array of {oldText, newText} objects.",
                );
              let r = detail;
              for (let e = 0; e < edits.length; e++) {
                let { oldText, newText } = edits[e] || {},
                  a = `Edit #${e + 1}`;
                if ("string" != typeof oldText || "string" != typeof newText)
                  throw Error(
                    `${a} must have string \`oldText\` and \`newText\` properties.`,
                  );
                if (!oldText.length)
                  throw Error(
                    `${a} has an empty \`oldText\`. Provide a non-empty substring to match.`,
                  );
                let l = r.indexOf(oldText);
                if (-1 === l)
                  throw Error(
                    `${a}: \`oldText\` was not found in the memory page. Call ${MEMORY_COMMAND_FUNCTION_ID} with command="${o.READ}" and copy exact text without line-number prefixes.`,
                  );
                if (l !== r.lastIndexOf(oldText))
                  throw Error(
                    `${a}: \`oldText\` matched more than once. Include more surrounding context so it matches exactly once.`,
                  );
                r = r.slice(0, l) + newText + r.slice(l + oldText.length);
              }
              return r;
            })({
              detail: t.memory.detail,
              edits: u.edits,
            }),
          })
        : handleStore2({
            store,
            id: u.id,
          });
  } else
    throw Error(
      `Unknown memory command "${command}". Use ${Object.values(o).join(", ")}.`,
    );
  return {
    ...d,
    action: {
      [o.ADD]: "add",
      [o.EDIT]: "update",
      [o.DELETE]: "delete",
    }[command],
    content: JSON.stringify({
      ok: true,
      id: d.memory.id,
      title: getMemoryTitleAndDescription(d.memory).title,
    }),
  };
};
MemoryCommandRuntimeApi = {};
export {
  MemoryCommandRuntimeApi,
  MemoryCommandRuntimeSection3,
  MemoryCommandRuntimeSection5,
};
export {
  parseMemoryPage,
  cloneMemoryList,
  matchesMemoryScope,
  getMemoryTitleAndDescription as c,
  UuidUtilitiesApi,
  DEFAULT_MEMORY_QUERY_LIMIT,
  filterMemoriesByScopes as f,
};
export {
  DEFAULT_MEMORY_SETTINGS,
  EMPTY_MEMORIES,
  MEMORY_COMMAND_FUNCTION_ID,
  MEMORY_PLUGIN_UUID,
  MEMORY_RUNTIME_ID,
};
export { getMemoryTitleAndDescription };
export {
  filterMemoriesByScopes,
  handleStore2,
  upsertMemory,
  getMemoryScopes,
  handleGetMemoriesByEntityScopes,
};
export { buildMemoryScopesPrompt };
export { MEMORY_PLUGIN, createMemoryPlugin, runMemoryCommand };
