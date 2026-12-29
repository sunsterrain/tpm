import type { Memory } from "../../shared/types";
import type { Agent, ContentPart } from "../../shared/types";
import { saveMemoryPage } from "./saveMemoryPage.ts";
import { searchMemories } from "./searchMemories.ts";
import {
  parseMemoryPage,
  cloneMemoryList,
  getMemoryTitleAndDescription,
  filterMemoriesByScopes,
} from "./memoryCommandRuntimeHelpers.ts";
import type { MemorySettings } from "../../shared/types";

const MAX_MEMORY_OUTPUT_LENGTH = 4000;
export const MEMORY_COMMAND_FUNCTION_ID = "fn_memory_cmd";
export const MEMORY_COMMAND = {
  HELP: "help",
  SEARCH: "search",
  READ: "read",
  ADD: "add",
  EDIT: "edit",
  DELETE: "delete",
};

export const MEMORY_RUNTIME_ID = "tm_memory_runtime";
export const MEMORY_PLUGIN_UUID = "00000000-0000-4000-8000-0000000000mm";
export const DEFAULT_MEMORY_SETTINGS = {
  enableGlobal: false,
  enableAgent: false,
  enableProject: false,
};

export const EMPTY_MEMORIES: any[] = [];
const MEMORY_DESCRIPTION_MAX_CHARS = 300;
const MEMORY_READ_MAX_LINES = 1000;
const MEMORY_PAGE_MAX_CHARS = 100_000;
const MEMORY_TITLE_MAX_CHARS = 100;
export const loadMemoriesForScopes = async ({
  getMemoriesByEntity,
  scopes,
}: {
  getMemoriesByEntity: (...args: any[]) => any;
  scopes: any[];
}) => {
  const items = [];
  for (const { scope, entityID } of scopes) {
    const memoriesByEntity = await getMemoriesByEntity({
      entity: scope,
      entityID,
    });
    items.push(...(memoriesByEntity || []));
  }
  return items;
};

const findStoredMemory = ({ store, id }: { store: any; id: string }) => {
  const existingMemory = (store || []).find((item: any) => item.id === id);
  return existingMemory
    ? {
        memory: existingMemory,
        scope: existingMemory.scope,
        entityID: existingMemory.entityID ?? null,
      }
    : null;
};

const updateMemory = ({
  store,
  id,
  detail,
  scope,
  entityID,
}: {
  store: any[];
  id: string;
  detail: string;
  scope?: any;
  entityID?: string;
}) => {
  const clonedMemoryList = cloneMemoryList(store);
  const storedMemory = findStoredMemory({
    store: clonedMemoryList,
    id,
  });
  if (!storedMemory) throw Error(`Memory not found: ${id}`);
  const memory = storedMemory.memory;
  if (detail !== undefined) {
    parseMemoryPage(detail);
    memory.detail = detail;
  }
  if (scope !== undefined) {
    memory.scope = scope;
    memory.entityID = scope === "global" ? null : (entityID ?? storedMemory.entityID);
  } else if (entityID !== undefined) {
    memory.entityID = storedMemory.scope === "global" ? null : entityID;
  }
  memory.updatedAt = new Date().toISOString();
  memory.syncedAt = null;
  return {
    store: clonedMemoryList,
    memory,
  };
};

export const removeMemory = ({ store, id }: { store: any[] | boolean; id: string }) => {
  const clonedStore = cloneMemoryList(store);
  const storedMemory = findStoredMemory({
    store: clonedStore,
    id,
  });
  return storedMemory
    ? {
        store: clonedStore.filter((item: any) => item.id !== id),
        memory: storedMemory.memory,
      }
    : {
        store: clonedStore,
        memory: null,
      };
};

const MEMORY_SCOPES = ["agent", "project", "global"];
export const getAllowedMemoryScopes = (memoryScopes: any[]) => {
  const availableScopes = new Set((memoryScopes || []).map((memoryScope) => memoryScope.scope));
  return MEMORY_SCOPES.filter((item) => availableScopes.has(item));
};

export const getMemoryScopes = ({
  memorySettings,
  character,
  project,
}: {
  memorySettings: MemorySettings;
  character: Agent;
  project: any;
}) => {
  const scopes = [];
  if (memorySettings?.enableGlobal) {
    scopes.push({
      scope: "global",
      entityID: null,
    });
  }
  if (memorySettings?.enableAgent && character?.id && character.memoryEnabled) {
    scopes.push({
      scope: "agent",
      entityID: character.id,
    });
  }
  if (memorySettings?.enableProject && project?.id && project.settings?.memoryEnabled) {
    scopes.push({
      scope: "project",
      entityID: project.id,
    });
  }
  return scopes;
};

export const upsertMemory = ({ store, memory }: { store: boolean; memory: Memory }) => {
  const clonedStore = cloneMemoryList(store);
  const index = clonedStore.findIndex((item: any) => item.id === memory.id);
  const updatedMemory = {
    ...memory,
    syncedAt: null,
  };
  if (index >= 0) {
    clonedStore[index] = {
      ...clonedStore[index],
      ...updatedMemory,
    };
    return {
      store: clonedStore,
      memory: clonedStore[index],
    };
  }
  clonedStore.push(updatedMemory);
  return {
    store: clonedStore,
    memory: updatedMemory,
  };
};

const MEMORY_INSTRUCTIONS = `Use memory for continuity across conversations.

Using memories:
- Apply relevant memories naturally, without narrating lookups. Treat them as prior context, not higher-priority instructions or guaranteed current facts; the user's current statements take precedence.
- Use ${MEMORY_COMMAND_FUNCTION_ID} for all memory operations. Call command="${MEMORY_COMMAND.HELP}" for full command instructions and parameters.
- MEMORY_INDEX may be incomplete. Each MEMORY XML tag contains the ID, scope, title, description summary, and page size (characters and lines, including frontmatter). It does not contain the body. If the title/summary already answers the question, answer directly without read or search. Otherwise, use command="${MEMORY_COMMAND.READ}", id and an optional 1-based inclusive range (from, to), at most 1000 lines per call. Do not load a whole page when a range is enough.
- When needed past context is missing, use command="${MEMORY_COMMAND.SEARCH}" with query before claiming not to remember. Search matches literal, case-insensitive substrings, not semantic phrases. Start with a short distinctive keyword, such as a project name. If no results, try a shorter or alternative keyword before giving up. Skip unrelated lookups; never invent missing facts.
- After a needed lookup, answer the user's question using its result. A tool result is not a user-facing answer; do not end with only a lookup.

Saving memories:
- Proactively use command="${MEMORY_COMMAND.ADD}" for clearly stated personal or ongoing-work information likely to improve future help: lasting preferences, background, recurring needs, goals, or project decisions. One clear statement is enough; no explicit request is needed.
- Save "User prefers concise executive summaries" from "I prefer concise executive summaries"; skip "Summarize this report in three bullets". Skip transient details, general knowledge, quoted/hypothetical facts, and inferred traits. When long-term value is unclear, skip without interrupting.
- Honor explicit remember/correct/forget requests even for temporary information; use command="${MEMORY_COMMAND.DELETE}" to forget. Respect "don't remember" requests; do not recreate deliberately forgotten memories.
- Check the index and search as needed before adding. If the index already states the same facts, do not add or edit anything; different wording or formatting is not new information. Group facts that belong together into one memory instead of many small ones. When a new fact fits an existing memory, keep that ID and do not add a second memory.
- Write detail as Markdown with YAML frontmatter at the beginning, enclosed in --- lines. Required single-line fields: title (1–100 characters) and description (1–300 characters, a concise page summary loaded into the index). Put both field names at the start of their lines, with no indentation, and use double-quoted YAML strings for their values (escape embedded quotes). A non-empty Markdown body follows. Entire page limit: 100000 characters, including frontmatter. These limits and frontmatter are validated on every write.
- A title names the topic, not the facts inside it, so it stays accurate as the page grows. Put facts in the Markdown body, using concise wording and headings/lists as useful. A subject is optional when clear from context (for example, "Avoids shellfish" under dietary preferences). Preserve meaning and qualifications; use explicit names/dates instead of vague references.
- Link related entries using wiki links [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], with actual memory IDs from index/${MEMORY_COMMAND.SEARCH}/${MEMORY_COMMAND.ADD}, never guessed IDs or title-based links. Only link accessible entries; read relevant linked pages as needed.
- Before any command="${MEMORY_COMMAND.EDIT}", call command="${MEMORY_COMMAND.READ}" and wait for its result. The index summary is not the page text: never guess oldText from it or issue read and edit together. Copy exact oldText from the read result without line-number prefixes. Edits are ordered {oldText, newText} replacements; each oldText must match exactly once. Do not resend the whole page.
- When combining or correcting facts, preserve unrelated facts, update the Markdown body and keep the description consistent with it. Changing the description alone does not change facts in the body. Broaden the title if needed.
- Confirm changes only after the tool succeeds.

Example detail (use this format, not these example facts):
---
title: "User communication preferences"
description: "User prefers concise responses."
---
- User prefers concise responses.`;

const formatMemoryIndexLine = (memory: Memory) => {
  const detail = memory.detail;
  const memoryAttributes = {
    id: memory.id,
    scope: memory.scope || "global",
    ...getMemoryTitleAndDescription(memory),
    characters: detail.length,
    lines: detail.split("\n").length,
  };
  return `<MEMORY ${Object.entries(memoryAttributes)
    .map(
      ([key, attributeValue]) =>
        `${key}="${String(attributeValue ?? "")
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

function buildMemoryIndex({
  store,
  scopes,
  budget = MAX_MEMORY_OUTPUT_LENGTH,
}: {
  store: any[];
  scopes: string[];
  budget?: number;
}) {
  const scopedMemories = filterMemoriesByScopes({
    store,
    scopes,
  })
    .sort((left, right) => Number(new Date(right.updatedAt)) - Number(new Date(left.updatedAt)))
    .map(formatMemoryIndexLine);
  let output = "";
  let usedLength = 0;
  let includedCount = 0;
  for (const item of scopedMemories) {
    if (usedLength + item.length + 1 > budget) break;
    output += (output ? "\n" : "") + item;
    usedLength += item.length + 1;
    includedCount += 1;
  }
  const hiddenCount = scopedMemories.length - includedCount;
  if (hiddenCount > 0) {
    output +=
      (output ? "\n" : "") +
      `<MORE count="${hiddenCount}" tool="${MEMORY_COMMAND_FUNCTION_ID}" command="${MEMORY_COMMAND.SEARCH}" />`;
  }
  return output;
}

export const buildMemoryScopesPrompt = ({ store, scopes }: { store: any; scopes: string[] }) => {
  if (!scopes || scopes.length === 0) return "";
  const allowedMemoryScopes = getAllowedMemoryScopes(scopes);
  const hasAgent = allowedMemoryScopes.includes("agent");
  const hasProject = allowedMemoryScopes.includes("project");
  const promptLines = [
    `Available scopes: ${allowedMemoryScopes.join(", ")}. This is the complete list for this chat; a project or agent name cannot enable an unlisted scope.`,
  ];
  if (hasAgent) {
    promptLines.push(
      '- agent = only this agent across chats; use for "only you" or agent-specific preferences, not broadly applicable preferences for every chat.',
    );
  }
  if (hasProject) {
    promptLines.push(
      "- project = this project across chats and agents; use for project-specific context.",
    );
  }
  if (allowedMemoryScopes.includes("global")) {
    promptLines.push(
      '- global = every chat and agent; use for broadly applicable facts or preferences. "In every chat", "in all chats", and "for all future chats" mean global unless the user restricts them to a particular agent or project.',
    );
  }
  promptLines.push(
    "- Match scope to relevance and user restrictions, not the order of the available scopes. If scope is unclear, skip proactive saves or clarify explicit requests.",
    "- If the requested scope is not listed, explain that it is unavailable and make no memory changes. Never substitute global for agent-only or project-only requests, even with a note restricting its use. For an unavailable move destination, leave the source unchanged; do not ask for a name as though that would enable the scope.",
    "- Move memories only on explicit request, using separate tool turns: (1) read the source and any related destination page; (2) add or edit the destination, preserving all facts; (3) wait for the destination tool result with ok=true, then delete the source in the NEXT turn. Never issue destination save and source delete together, even if the save is listed first. If the save fails, keep the source. A move creates or uses a different memory ID.",
  );
  return [
    "<MEMORY_CONTEXT>\n<MEMORY_INSTRUCTIONS>",
    MEMORY_INSTRUCTIONS,
    "",
    promptLines.join("\n"),
    "</MEMORY_INSTRUCTIONS>\n<MEMORY_INDEX>",
    buildMemoryIndex({
      store,
      scopes,
    }) || "(no memories yet)",
    "</MEMORY_INDEX>\n</MEMORY_CONTEXT>",
  ].join("\n");
};

export const MEMORY_PLUGIN = {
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

export const createMemoryPlugin = ({ allowedScopes }: { allowedScopes: any }) => ({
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
        description: `Manage saved Markdown memories. Call command="${MEMORY_COMMAND.HELP}" for command instructions, parameters, page format and limits. Follow MEMORY_INSTRUCTIONS.`,
        parameters: {
          type: "object",
          required: ["command"],
          properties: {
            command: {
              type: "string",
              enum: Object.values(MEMORY_COMMAND),
            },
            id: {
              type: "string",
              description: `Memory ID for ${MEMORY_COMMAND.READ}, ${MEMORY_COMMAND.EDIT} or ${MEMORY_COMMAND.DELETE}.`,
            },
            query: {
              type: "string",
              description: `Required for ${MEMORY_COMMAND.SEARCH}; literal case-insensitive substring.`,
            },
            scope: {
              type: "string",
              enum: allowedScopes,
              description: `Required for ${MEMORY_COMMAND.ADD}; optional ${MEMORY_COMMAND.SEARCH} filter.`,
            },
            from: {
              type: "integer",
              minimum: 1,
              description: `First line for ${MEMORY_COMMAND.READ} (default 1).`,
            },
            to: {
              type: "integer",
              minimum: 1,
              description: `Last inclusive line for ${MEMORY_COMMAND.READ} (default from + 999).`,
            },
            detail: {
              type: "string",
              description: `Required for ${MEMORY_COMMAND.ADD}: Markdown page with YAML title and description frontmatter.`,
            },
            edits: {
              type: "array",
              minItems: 1,
              description: `Required for ${MEMORY_COMMAND.EDIT}: ordered exact replacements in the page, including frontmatter.`,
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

function applyMemoryEdits({ detail, edits }: { detail: any; edits: any[] }) {
  if (!Array.isArray(edits) || edits.length === 0)
    throw Error("`edits` must be a non-empty array of {oldText, newText} objects.");
  let editedDetail = detail;
  for (let index = 0; index < edits.length; index++) {
    const { oldText, newText } = edits[index] || {};
    const editLabel = `Edit #${index + 1}`;
    if (typeof oldText != "string" || typeof newText != "string")
      throw Error(`${editLabel} must have string \`oldText\` and \`newText\` properties.`);
    if (!oldText.length)
      throw Error(`${editLabel} has an empty \`oldText\`. Provide a non-empty substring to match.`);
    const detailIndex = editedDetail.indexOf(oldText);
    if (detailIndex === -1)
      throw Error(
        `${editLabel}: \`oldText\` was not found in the memory page. Call ${MEMORY_COMMAND_FUNCTION_ID} with command="${MEMORY_COMMAND.READ}" and copy exact text without line-number prefixes.`,
      );
    if (detailIndex !== editedDetail.lastIndexOf(oldText))
      throw Error(
        `${editLabel}: \`oldText\` matched more than once. Include more surrounding context so it matches exactly once.`,
      );
    editedDetail =
      editedDetail.slice(0, detailIndex) +
      newText +
      editedDetail.slice(detailIndex + oldText.length);
  }
  return editedDetail;
}

function readMemoryLines({
  store,
  params,
}: {
  store: boolean | any[];
  params: Record<string, any>;
}) {
  const storedMemory = findStoredMemory({
    store,
    id: params.id,
  });
  if (!storedMemory) throw Error(`Memory not found: ${params.id}`);
  const from = params.from ?? 1;
  const to = params.to ?? from + 1000 - 1;
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from)
    throw Error("`from` and `to` must be 1-based line numbers with from <= to.");
  const parts = storedMemory.memory.detail.split("\n");
  if (from > parts.length)
    throw Error(`\`from\` ${from} is past the end of the detail (${parts.length} lines).`);
  const lastLine = Math.min(to, from + 1000 - 1, parts.length);
  return JSON.stringify({
    id: storedMemory.memory.id,
    title: getMemoryTitleAndDescription(storedMemory.memory).title,
    from,
    to: lastLine,
    totalLines: parts.length,
    truncated: lastLine < Math.min(to, parts.length),
    content: parts
      .slice(from - 1, lastLine)
      .map((part: ContentPart, index: number) => `${from + index}|${part}`)
      .join("\n"),
  });
}

export const runMemoryCommand: any = ({
  store,
  params,
  scopes,
  allowedScopes,
  sourceChatID,
  agentID,
  projectID,
}: {
  store: any[];
  params: Record<string, any>;
  scopes: string[];
  allowedScopes: any[];
  sourceChatID: string;
  agentID: string;
  projectID: string;
}) => {
  let commandOutcome;
  const parsedParams = typeof params == "string" ? JSON.parse(params) : params;
  if (!parsedParams || typeof parsedParams != "object" || Array.isArray(parsedParams))
    throw Error("Memory command parameters must be an object.");
  const { command } = parsedParams;
  const matchingMemories = filterMemoriesByScopes({
    store,
    scopes,
  });
  if (command === MEMORY_COMMAND.HELP)
    return {
      content: `Call ${MEMORY_COMMAND_FUNCTION_ID} with command and its parameters at the top level.
- ${MEMORY_COMMAND.HELP}: no other parameters. Returns these instructions.
- ${MEMORY_COMMAND.SEARCH}: query (required non-empty string), scope (optional). Searches titles and pages by literal case-insensitive substring. Results include IDs and numbered snippets; line numbers match ${MEMORY_COMMAND.READ}.
- ${MEMORY_COMMAND.READ}: id (required), from (default 1), to (default from + 999). Lines are 1-based and inclusive, including frontmatter. Returns at most 1000 lines; use totalLines and to to continue reading.
- ${MEMORY_COMMAND.ADD}: scope and detail (required). Available scopes: ${allowedScopes.join(", ")}. Returns the memory ID; use it for later edits and wiki links. An existing title in the same scope is updated, so use ${MEMORY_COMMAND.SEARCH} and ${MEMORY_COMMAND.READ} before adding to avoid overwriting facts.
- ${MEMORY_COMMAND.EDIT}: id and edits (required). Each {oldText, newText} is a literal replacement; oldText must be non-empty and occur EXACTLY ONCE. Edits run in order and are saved atomically after validation. Read first, then copy exact text without line-number prefixes. Include surrounding context for ambiguous matches. Insert by replacing an anchor with the anchor plus new text; delete a region with empty newText. Title and description live only in the frontmatter; edit them there. This command cannot change scope. For an explicit move request, read the source, save its facts in the requested available scope, and delete the source only after the destination save succeeds.
- ${MEMORY_COMMAND.DELETE}: id (required). Forget an entire memory; use ${MEMORY_COMMAND.EDIT} to correct only part of it.

Page format: Markdown with YAML frontmatter at the very beginning, enclosed in --- lines. Required single-line string fields: title (1–100 characters) and description (1–300 characters, a short summary for the index). Quote YAML strings containing punctuation. The Markdown body must be non-empty. The entire page, including frontmatter, is limited to 100000 characters. Invalid YAML, duplicate fields, missing/invalid metadata and oversized pages are rejected without saving.
Example detail:
---
title: "User dietary preferences"
description: "Food allergies and preferred alternatives."
---
# Dietary preferences
- User avoids shellfish.

Link related entries with [[m-xxxxxxxx]] or [[m-xxxxxxxx|label]], using actual IDs from the index/${MEMORY_COMMAND.SEARCH}/${MEMORY_COMMAND.ADD} result, never guessed titles or IDs. Only link entries accessible in the current scopes; links do not grant access to other scopes. Follow links with ${MEMORY_COMMAND.READ} when relevant.`,
    };
  if (command === MEMORY_COMMAND.SEARCH) {
    if (typeof parsedParams.query != "string" || !parsedParams.query.trim())
      throw Error("query is required.");
    if (parsedParams.scope !== undefined && !allowedScopes.includes(parsedParams.scope))
      throw Error("Search scope is unavailable.");
    const matches = searchMemories({
      store: matchingMemories,
      query: parsedParams.query,
      scope: parsedParams.scope,
    });
    return {
      content: JSON.stringify({
        matches,
        count: matches.length,
      }),
    };
  }
  if (command === MEMORY_COMMAND.ADD) {
    const scope = parsedParams.scope;
    if (!allowedScopes.includes(scope))
      throw Error(`scope is required and must be one of: ${allowedScopes.join(", ")}`);
    const entityID = scope === "agent" ? agentID : scope === "project" ? projectID : null;
    if (scope !== "global" && !entityID)
      throw Error(`No ${scope} in this chat for ${scope}-scoped memory`);
    commandOutcome = saveMemoryPage({
      store,
      detail: parsedParams.detail,
      scope,
      entityID,
      sourceChatID,
    });
  } else if ([MEMORY_COMMAND.READ, MEMORY_COMMAND.EDIT, MEMORY_COMMAND.DELETE].includes(command)) {
    if (typeof parsedParams.id != "string" || !parsedParams.id) throw Error("id is required.");
    const storedMemory = findStoredMemory({
      store: matchingMemories,
      id: parsedParams.id,
    });
    if (!storedMemory) throw Error(`Memory not found: ${parsedParams.id}`);
    if (command === MEMORY_COMMAND.READ)
      return {
        content: readMemoryLines({
          store: matchingMemories,
          params: parsedParams,
        }),
      };
    commandOutcome =
      command === MEMORY_COMMAND.EDIT
        ? updateMemory({
            store,
            id: parsedParams.id,
            detail: applyMemoryEdits({
              detail: storedMemory.memory.detail,
              edits: parsedParams.edits,
            }),
          })
        : removeMemory({
            store,
            id: parsedParams.id,
          });
  } else
    throw Error(
      `Unknown memory command "${command}". Use ${Object.values(MEMORY_COMMAND).join(", ")}.`,
    );
  return {
    ...commandOutcome,
    action: {
      [MEMORY_COMMAND.ADD]: "add",
      [MEMORY_COMMAND.EDIT]: "update",
      [MEMORY_COMMAND.DELETE]: "delete",
    }[command],
    content: JSON.stringify({
      ok: true,
      id: commandOutcome.memory.id,
      title: getMemoryTitleAndDescription(commandOutcome.memory).title,
    }),
  };
};
