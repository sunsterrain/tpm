import stableStringify from "fast-json-stable-stringify";

const cleanJsonSchema = (schema, parentKey) => {
  if (Array.isArray(schema)) {
    const mapped = schema.map((item) => cleanJsonSchema(item));
    return ["enum", "required", "type"].includes(parentKey) &&
      mapped.every(
        (item) =>
          item === null ||
          ["string", "number", "boolean"].includes(typeof item),
      )
      ? mapped.sort((left, right) => {
          const leftKey = stableStringify(left);
          const rightKey = stableStringify(right);
          return leftKey < rightKey ? -1 : +(leftKey > rightKey);
        })
      : mapped;
  }
  return schema && typeof schema == "object"
    ? Object.fromEntries(
        Object.keys(schema)
          .sort()
          .map((item) => [item, cleanJsonSchema(schema[item], item)]),
      )
    : schema;
};

export const sortToolDefinitions = (functions) =>
  Array.isArray(functions)
    ? functions
        .filter(Boolean)
        .map((item) => JSON.parse(stableStringify(cleanJsonSchema(item))))
        .sort((left, right) => {
          const name = left?.name || left?.function?.name || "";
          const name2 = right?.name || right?.function?.name || "";
          if (name < name2) return -1;
          if (name > name2) return 1;
          const leftKey = stableStringify(left);
          const rightKey = stableStringify(right);
          return leftKey < rightKey ? -1 : +(leftKey > rightKey);
        })
    : [];
