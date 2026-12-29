import type { Memory } from "../../shared/types";
import { load, JSON_SCHEMA } from "js-yaml";

export const DEFAULT_MEMORY_QUERY_LIMIT = 20;
export const parseMemoryPage = (text: string) => {
  let frontmatter;
  if (typeof text != "string" || text.length > 100_000)
    throw Error("Memory page must be a string of at most 100000 characters.");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match)
    throw Error(
      "Memory page must start with YAML frontmatter containing title and description, enclosed in --- lines.",
    );
  try {
    frontmatter = load(match[1], {
      schema: JSON_SCHEMA,
    });
  } catch (error: any) {
    throw Error(`Invalid memory frontmatter: ${error.message}`);
  }
  if (!frontmatter || typeof frontmatter != "object" || Array.isArray(frontmatter))
    throw Error("Memory frontmatter must be a mapping with title and description.");
  for (const [fieldName, maxLength] of [
    ["title", 100],
    ["description", 300],
  ] as Array<[string, number]>) {
    const fieldText = frontmatter[fieldName];
    if (
      typeof fieldText != "string" ||
      !fieldText.trim() ||
      fieldText.length > maxLength ||
      /[\r\n]/.test(fieldText)
    )
      throw Error(`Memory ${fieldName} must be a single-line string of 1–${maxLength} characters.`);
  }
  const pageBody = text.slice(match[0].length);
  if (!pageBody.trim())
    throw Error("Memory page must contain a Markdown body after the frontmatter.");
  return {
    title: frontmatter.title.trim(),
    description: frontmatter.description.trim(),
    body: pageBody,
  };
};

export const getMemoryTitleAndDescription = (memory: Memory) => {
  if (!memory)
    return {
      title: "",
      description: "",
    };
  const { title, description } = parseMemoryPage(memory.detail);
  return {
    title,
    description,
  };
};

export const cloneMemoryList = (store: any) =>
  (store || []).map((item: any) => ({
    ...item,
  }));

export const matchesMemoryScope = (
  memoryScope: Memory,
  { scope, entityID }: { scope: string; entityID: string | null },
) => memoryScope.scope === scope && (scope === "global" || memoryScope.entityID === entityID);

export const filterMemoriesByScopes = ({
  store,
  scopes,
}: {
  store: any[];
  scopes:
    | string[]
    | { scope: string; entityID: string }[]
    | { scope: string; entityID: any }[]
    | undefined;
}) => {
  const memories = store || [];
  return scopes
    ? memories.filter((item) => scopes.some((scope: any) => matchesMemoryScope(item, scope)))
    : memories;
};
