import { load, JSON_SCHEMA } from "js-yaml";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
let MemoryCommandRuntimeSection5;
let MemoryCommandRuntimeSection3;
let MemoryCommandRuntimeApi;
let number = 4e3;
let DEFAULT_MEMORY_QUERY_LIMIT = 20;
let MEMORY_COMMAND_FUNCTION_ID = "fn_memory_cmd";
let record = {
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
  c: record,
  $: MemoryCommandRuntime_$,
  M: MemoryCommandRuntime_M,
  d: number,
  N: MEMORY_PAGE_MAX_CHARS,
  V: MEMORY_RUNTIME_ID,
  j: MEMORY_PLUGIN_UUID,
  z: DEFAULT_MEMORY_QUERY_LIMIT,
  T: MemoryCommandRuntime_T,
};
let parseMemoryPage = (text) => {
  let object;
  if (typeof text != "string" || text.length > 1e5)
    throw Error("Memory page must be a string of at most 100000 characters.");
  let match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match)
    throw Error(
      "Memory page must start with YAML frontmatter containing title and description, enclosed in --- lines.",
    );
  try {
    object = load(match[1], {
      schema: JSON_SCHEMA,
    });
  } catch (error) {
    throw Error(`Invalid memory frontmatter: ${error.message}`);
  }
  if (!object || typeof object != "object" || Array.isArray(object))
    throw Error(
      "Memory frontmatter must be a mapping with title and description.",
    );
  for (let [value, value2] of [
    ["title", 100],
    ["description", 300],
  ]) {
    let text2 = object[value];
    if (
      typeof text2 != "string" ||
      !text2.trim() ||
      text2.length > value2 ||
      /[\r\n]/.test(text2)
    )
      throw Error(
        `Memory ${value} must be a single-line string of 1–${value2} characters.`,
      );
  }
  let sliced = text.slice(match[0].length);
  if (!sliced.trim())
    throw Error(
      "Memory page must contain a Markdown body after the frontmatter.",
    );
  return {
    title: object.title.trim(),
    description: object.description.trim(),
    body: sliced,
  };
};
let getMemoryTitleAndDescription = (value) => {
  if (!value)
    return {
      title: "",
      description: "",
    };
  let { title, description } = parseMemoryPage(value.detail);
  return {
    title,
    description,
  };
};
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let cloneMemoryList = (value) =>
  (value || []).map((item) => ({
    ...item,
  }));
let matchesMemoryScope = (value, { scope, entityID }) =>
  value.scope === scope && (scope === "global" || value.entityID === entityID);
let handleGetMemoriesByEntityScopes = async ({
  getMemoriesByEntity,
  scopes,
}) => {
  let items = [];
  for (let { scope, entityID } of scopes) {
    let memoriesByEntity = await getMemoriesByEntity({
      entity: scope,
      entityID,
    });
    items.push(...(memoriesByEntity || []));
  }
  return items;
};
let filterMemoriesByScopes = ({ store, scopes }) => {
  let items = store || [];
  return scopes
    ? items.filter((item) =>
        scopes.some((scope) => matchesMemoryScope(item, scope)),
      )
    : items;
};
let handleStore = ({ store, id: id }) => {
  let found = (store || []).find((item) => item.id === id);
  return found
    ? {
        memory: found,
        scope: found.scope,
        entityID: found.entityID ?? null,
      }
    : null;
};
import { handleStoreDetail } from "./MemoryCommandRuntimeParts/handleStoreDetail.jsx";
let handleStoreDetail2 = ({ store, id: id, detail, scope, entityID }) => {
  let cloneMemoryListResult = cloneMemoryList(store),
    handleStoreResult = handleStore({
      store: cloneMemoryListResult,
      id: id,
    });
  if (!handleStoreResult) throw Error(`Memory not found: ${id}`);
  let memory = handleStoreResult.memory;
  if (detail !== undefined) {
    parseMemoryPage(detail);
    memory.detail = detail;
  }
  if (scope !== undefined) {
    memory.scope = scope;
    memory.entityID =
      scope === "global" ? null : (entityID ?? handleStoreResult.entityID);
  } else
    entityID !== undefined &&
      (memory.entityID =
        handleStoreResult.scope === "global" ? null : entityID);
  memory.updatedAt = new Date().toISOString();
  memory.syncedAt = null;
  return {
    store: cloneMemoryListResult,
    memory,
  };
};
let handleStore2 = ({ store, id: id }) => {
  let items = cloneMemoryList(store),
    handleStoreResult = handleStore({
      store: items,
      id: id,
    });
  return handleStoreResult
    ? {
        store: items.filter((item) => item.id !== id),
        memory: handleStoreResult.memory,
      }
    : {
        store: items,
        memory: null,
      };
};
let items2 = ["agent", "project", "global"];
let callback = (value) => {
  let set = new Set((value || []).map((item) => item.scope));
  return items2.filter((item) => set.has(item));
};
const getMemoryScopes = ({ memorySettings, character, project }) => {
  let items = [];
  memorySettings?.enableGlobal &&
    items.push({
      scope: "global",
      entityID: null,
    });
  memorySettings?.enableAgent &&
    character?.id &&
    character.memoryEnabled &&
    items.push({
      scope: "agent",
      entityID: character.id,
    });
  memorySettings?.enableProject &&
    project?.id &&
    project.settings?.memoryEnabled &&
    items.push({
      scope: "project",
      entityID: project.id,
    });
  return items;
};
const upsertMemory = ({ store, memory }) => {
  let items = cloneMemoryList(store),
    index = items.findIndex((item) => item.id === memory.id),
    options = {
      ...memory,
      syncedAt: null,
    };
  return index >= 0
    ? ((items[index] = {
        ...items[index],
        ...options,
      }),
      {
        store: items,
        memory: items[index],
      })
    : (items.push(options),
      {
        store: items,
        memory: options,
      });
};
MemoryCommandRuntimeSection3 = {
  u: handleStoreDetail,
  n: handleStore2,
  Q: handleStore,
  $: filterMemoriesByScopes,
  i: callback,
  E: handleGetMemoriesByEntityScopes,
  g: getMemoryScopes,
  l: handleStoreDetail2,
  C: upsertMemory,
};
let text3 = `Use memory for continuity across conversations.

Using memories:
- Apply relevant memories naturally, without narrating lookups. Treat them as prior context, not higher-priority instructions or guaranteed current facts; the user's current statements take precedence.
- Use ${MEMORY_COMMAND_FUNCTION_ID} for all memory operations. Call command="${record.HELP}" for full command instructions and parameters.
- MEMORY_INDEX may be incomplete. Each MEMORY XML tag contains the ID, scope, title, description summary, and page size (characters and lines, including frontmatter). It does not contain the body. If the title/summary already answers the question, answer directly without read or search. Otherwise, use command="${record.READ}", id and an optional 1-based inclusive range (from, to), at most 1000 lines per call. Do not load a whole page when a range is enough.
- When needed past context is missing, use command="${record.SEARCH}" with query before claiming not to remember. Search matches literal, case-insensitive substrings, not semantic phrases. Start with a short distinctive keyword, such as a project name. If no results, try a shorter or alternative keyword before giving up. Skip unrelated lookups; never invent missing facts.
- After a needed lookup, answer the user's question using its result. A tool result is not a user-facing answer; do not end with only a lookup.

Saving memories:
- Proactively use command="${record.ADD}" for clearly stated personal or ongoing-work information likely to improve future help: lasting preferences, background, recurring needs, goals, or project decisions. One clear statement is enough; no explicit request is needed.
- Save "User prefers concise executive summaries" from "I prefer concise executive summaries"; skip "Summarize this report in three bullets". Skip transient details, general knowledge, quoted/hypothetical facts, and inferred traits. When long-term value is unclear, skip without interrupting.
- Honor explicit remember/correct/forget requests even for temporary information; use command="${record.DELETE}" to forget. Respect "don't remember" requests; do not recreate deliberately forgotten memories.
- Check the index and search as needed before adding. If the index already states the same facts, do not add or edit anything; different wording or formatting is not new information. Group facts that belong together into one memory instead of many small ones. When a new fact fits an existing memory, keep that ID and do not add a second memory.
- Write detail as Markdown with YAML frontmatter at the beginning, enclosed in --- lines. Required single-line fields: title (1–100 characters) and description (1–300 characters, a concise page summary loaded into the index). Put both field names at the start of their lines, with no indentation, and use double-quoted YAML strings for their values (escape embedded quotes). A non-empty Markdown body follows. Entire page limit: 100000 characters, including frontmatter. These limits and frontmatter are validated on every write.
- A title names the topic, not the facts inside it, so it stays accurate as the page grows. Put facts in the Markdown body, using concise wording and headings/lists as useful. A subject is optional when clear from context (for example, "Avoids shellfish" under dietary preferences). Preserve meaning and qualifications; use explicit names/dates instead of vague references.
- Link related entries using wiki links [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], with actual memory IDs from index/${record.SEARCH}/${record.ADD}, never guessed IDs or title-based links. Only link accessible entries; read relevant linked pages as needed.
- Before any command="${record.EDIT}", call command="${record.READ}" and wait for its result. The index summary is not the page text: never guess oldText from it or issue read and edit together. Copy exact oldText from the read result without line-number prefixes. Edits are ordered {oldText, newText} replacements; each oldText must match exactly once. Do not resend the whole page.
- When combining or correcting facts, preserve unrelated facts, update the Markdown body and keep the description consistent with it. Changing the description alone does not change facts in the body. Broaden the title if needed.
- Confirm changes only after the tool succeeds.

Example detail (use this format, not these example facts):
---
title: "User communication preferences"
description: "User prefers concise responses."
---
- User prefers concise responses.`;
let MemoryCommandRuntimeView = (props) => {
  let detail = props.detail,
    record2 = {
      id: props.id,
      scope: props.scope || "global",
      ...getMemoryTitleAndDescription(props),
      characters: detail.length,
      lines: detail.split("\n").length,
    };
  return `<MEMORY ${Object.entries(record2)
    .map(
      ([value, value2]) =>
        `${value}="${String(value2 ?? "")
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
  if (!scopes || scopes.length === 0) return "";
  let items = callback(scopes),
    value = items.includes("agent"),
    value2 = items.includes("project"),
    items3 = [
      `Available scopes: ${items.join(", ")}. This is the complete list for this chat; a project or agent name cannot enable an unlisted scope.`,
    ];
  value &&
    items3.push(
      '- agent = only this agent across chats; use for "only you" or agent-specific preferences, not broadly applicable preferences for every chat.',
    );
  value2 &&
    items3.push(
      "- project = this project across chats and agents; use for project-specific context.",
    );
  items.includes("global") &&
    items3.push(
      '- global = every chat and agent; use for broadly applicable facts or preferences. "In every chat", "in all chats", and "for all future chats" mean global unless the user restricts them to a particular agent or project.',
    );
  items3.push(
    "- Match scope to relevance and user restrictions, not the order of the available scopes. If scope is unclear, skip proactive saves or clarify explicit requests.",
    "- If the requested scope is not listed, explain that it is unavailable and make no memory changes. Never substitute global for agent-only or project-only requests, even with a note restricting its use. For an unavailable move destination, leave the source unchanged; do not ask for a name as though that would enable the scope.",
    "- Move memories only on explicit request, using separate tool turns: (1) read the source and any related destination page; (2) add or edit the destination, preserving all facts; (3) wait for the destination tool result with ok=true, then delete the source in the NEXT turn. Never issue destination save and source delete together, even if the save is listed first. If the save fails, keep the source. A move creates or uses a different memory ID.",
  );
  return [
    "<MEMORY_CONTEXT>\n<MEMORY_INSTRUCTIONS>",
    text3,
    "",
    items3.join("\n"),
    "</MEMORY_INSTRUCTIONS>\n<MEMORY_INDEX>",
    (({ store: store2, scopes: scopes2, budget = number }) => {
      let mapped = filterMemoriesByScopes({
          store: store2,
          scopes: scopes2,
        })
          .sort(
            (left, right) =>
              new Date(right.updatedAt) - new Date(left.updatedAt),
          )
          .map(MemoryCommandRuntimeView),
        text = "",
        number2 = 0,
        number3 = 0;
      for (let item of mapped) {
        if (number2 + item.length + 1 > budget) break;
        text += (text ? "\n" : "") + item;
        number2 += item.length + 1;
        number3 += 1;
      }
      let amount = mapped.length - number3;
      amount > 0 &&
        (text +=
          (text ? "\n" : "") +
          `<MORE count="${amount}" tool="${MEMORY_COMMAND_FUNCTION_ID}" command="${record.SEARCH}" />`);
      return text;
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
        description: `Manage saved Markdown memories. Call command="${record.HELP}" for command instructions, parameters, page format and limits. Follow MEMORY_INSTRUCTIONS.`,
        parameters: {
          type: "object",
          required: ["command"],
          properties: {
            command: {
              type: "string",
              enum: Object.values(record),
            },
            id: {
              type: "string",
              description: `Memory ID for ${record.READ}, ${record.EDIT} or ${record.DELETE}.`,
            },
            query: {
              type: "string",
              description: `Required for ${record.SEARCH}; literal case-insensitive substring.`,
            },
            scope: {
              type: "string",
              enum: allowedScopes,
              description: `Required for ${record.ADD}; optional ${record.SEARCH} filter.`,
            },
            from: {
              type: "integer",
              minimum: 1,
              description: `First line for ${record.READ} (default 1).`,
            },
            to: {
              type: "integer",
              minimum: 1,
              description: `Last inclusive line for ${record.READ} (default from + 999).`,
            },
            detail: {
              type: "string",
              description: `Required for ${record.ADD}: Markdown page with YAML title and description frontmatter.`,
            },
            edits: {
              type: "array",
              minItems: 1,
              description: `Required for ${record.EDIT}: ordered exact replacements in the page, including frontmatter.`,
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
  let handleStoreDetailResult,
    object = typeof params == "string" ? JSON.parse(params) : params;
  if (!object || typeof object != "object" || Array.isArray(object))
    throw Error("Memory command parameters must be an object.");
  let { command } = object,
    filterMemoriesByScopesResult = filterMemoriesByScopes({
      store,
      scopes,
    });
  if (command === record.HELP)
    return {
      content: `Call ${MEMORY_COMMAND_FUNCTION_ID} with command and its parameters at the top level.
- ${record.HELP}: no other parameters. Returns these instructions.
- ${record.SEARCH}: query (required non-empty string), scope (optional). Searches titles and pages by literal case-insensitive substring. Results include IDs and numbered snippets; line numbers match ${record.READ}.
- ${record.READ}: id (required), from (default 1), to (default from + 999). Lines are 1-based and inclusive, including frontmatter. Returns at most 1000 lines; use totalLines and to to continue reading.
- ${record.ADD}: scope and detail (required). Available scopes: ${allowedScopes.join(", ")}. Returns the memory ID; use it for later edits and wiki links. An existing title in the same scope is updated, so use ${record.SEARCH} and ${record.READ} before adding to avoid overwriting facts.
- ${record.EDIT}: id and edits (required). Each {oldText, newText} is a literal replacement; oldText must be non-empty and occur EXACTLY ONCE. Edits run in order and are saved atomically after validation. Read first, then copy exact text without line-number prefixes. Include surrounding context for ambiguous matches. Insert by replacing an anchor with the anchor plus new text; delete a region with empty newText. Title and description live only in the frontmatter; edit them there. This command cannot change scope. For an explicit move request, read the source, save its facts in the requested available scope, and delete the source only after the destination save succeeds.
- ${record.DELETE}: id (required). Forget an entire memory; use ${record.EDIT} to correct only part of it.

Page format: Markdown with YAML frontmatter at the very beginning, enclosed in --- lines. Required single-line string fields: title (1–100 characters) and description (1–300 characters, a short summary for the index). Quote YAML strings containing punctuation. The Markdown body must be non-empty. The entire page, including frontmatter, is limited to 100000 characters. Invalid YAML, duplicate fields, missing/invalid metadata and oversized pages are rejected without saving.
Example detail:
---
title: "User dietary preferences"
description: "Food allergies and preferred alternatives."
---
# Dietary preferences
- User avoids shellfish.

Link related entries with [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], using actual IDs from the index/${record.SEARCH}/${record.ADD} result, never guessed titles or IDs. Only link entries accessible in the current scopes; links do not grant access to other scopes. Follow links with ${record.READ} when relevant.`,
    };
  if (command === record.SEARCH) {
    if (typeof object.query != "string" || !object.query.trim())
      throw Error("query is required.");
    if (object.scope !== undefined && !allowedScopes.includes(object.scope))
      throw Error("Search scope is unavailable.");
    let list = handleStoreQuery({
      store: filterMemoriesByScopesResult,
      query: object.query,
      scope: object.scope,
    });
    return {
      content: JSON.stringify({
        matches: list,
        count: list.length,
      }),
    };
  }
  if (command === record.ADD) {
    let scope = object.scope;
    if (!allowedScopes.includes(scope))
      throw Error(
        `scope is required and must be one of: ${allowedScopes.join(", ")}`,
      );
    let value =
      scope === "agent" ? agentID : scope === "project" ? projectID : null;
    if (scope !== "global" && !value)
      throw Error(`No ${scope} in this chat for ${scope}-scoped memory`);
    handleStoreDetailResult = handleStoreDetail({
      store,
      detail: object.detail,
      scope,
      entityID: value,
      sourceChatID,
    });
  } else if ([record.READ, record.EDIT, record.DELETE].includes(command)) {
    if (typeof object.id != "string" || !object.id)
      throw Error("id is required.");
    let handleStoreResult = handleStore({
      store: filterMemoriesByScopesResult,
      id: object.id,
    });
    if (!handleStoreResult) throw Error(`Memory not found: ${object.id}`);
    if (command === record.READ)
      return {
        content: (({ store: store2, params: params2 }) => {
          let handleStoreResult2 = handleStore({
            store: store2,
            id: params2.id,
          });
          if (!handleStoreResult2)
            throw Error(`Memory not found: ${params2.id}`);
          let from = params2.from ?? 1,
            number2 = params2.to ?? from + 1e3 - 1;
          if (
            !Number.isInteger(from) ||
            !Number.isInteger(number2) ||
            from < 1 ||
            number2 < from
          )
            throw Error(
              "`from` and `to` must be 1-based line numbers with from <= to.",
            );
          let parts = handleStoreResult2.memory.detail.split("\n");
          if (from > parts.length)
            throw Error(
              `\`from\` ${from} is past the end of the detail (${parts.length} lines).`,
            );
          let value = Math.min(number2, from + 1e3 - 1, parts.length);
          return JSON.stringify({
            id: handleStoreResult2.memory.id,
            title: getMemoryTitleAndDescription(handleStoreResult2.memory)
              .title,
            from: from,
            to: value,
            totalLines: parts.length,
            truncated: value < Math.min(number2, parts.length),
            content: parts
              .slice(from - 1, value)
              .map((item, index) => `${from + index}|${item}`)
              .join("\n"),
          });
        })({
          store: filterMemoriesByScopesResult,
          params: object,
        }),
      };
    handleStoreDetailResult =
      command === record.EDIT
        ? handleStoreDetail2({
            store,
            id: object.id,
            detail: (({ detail, edits }) => {
              if (!Array.isArray(edits) || edits.length === 0)
                throw Error(
                  "`edits` must be a non-empty array of {oldText, newText} objects.",
                );
              let value = detail;
              for (let index = 0; index < edits.length; index++) {
                let { oldText, newText } = edits[index] || {},
                  text = `Edit #${index + 1}`;
                if (typeof oldText != "string" || typeof newText != "string")
                  throw Error(
                    `${text} must have string \`oldText\` and \`newText\` properties.`,
                  );
                if (!oldText.length)
                  throw Error(
                    `${text} has an empty \`oldText\`. Provide a non-empty substring to match.`,
                  );
                let index2 = value.indexOf(oldText);
                if (-1 === index2)
                  throw Error(
                    `${text}: \`oldText\` was not found in the memory page. Call ${MEMORY_COMMAND_FUNCTION_ID} with command="${record.READ}" and copy exact text without line-number prefixes.`,
                  );
                if (index2 !== value.lastIndexOf(oldText))
                  throw Error(
                    `${text}: \`oldText\` matched more than once. Include more surrounding context so it matches exactly once.`,
                  );
                value =
                  value.slice(0, index2) +
                  newText +
                  value.slice(index2 + oldText.length);
              }
              return value;
            })({
              detail: handleStoreResult.memory.detail,
              edits: object.edits,
            }),
          })
        : handleStore2({
            store,
            id: object.id,
          });
  } else
    throw Error(
      `Unknown memory command "${command}". Use ${Object.values(record).join(", ")}.`,
    );
  return {
    ...handleStoreDetailResult,
    action: {
      [record.ADD]: "add",
      [record.EDIT]: "update",
      [record.DELETE]: "delete",
    }[command],
    content: JSON.stringify({
      ok: true,
      id: handleStoreDetailResult.memory.id,
      title: getMemoryTitleAndDescription(handleStoreDetailResult.memory).title,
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
