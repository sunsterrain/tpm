import stableStringify from "fast-json-stable-stringify";

const cleanJsonSchema = (schema: any, parentKey?: any): any => {
  if (Array.isArray(schema)) {
    const cleanedItems: any = schema.map((item): any => cleanJsonSchema(item));
    return ["enum", "required", "type"].includes(parentKey) &&
      cleanedItems.every(
        (item: any) => item === null || ["string", "number", "boolean"].includes(typeof item),
      )
      ? cleanedItems.sort((left: any, right: any) => {
          const leftKey = stableStringify(left);
          const rightKey = stableStringify(right);
          return leftKey < rightKey ? -1 : +(leftKey > rightKey);
        })
      : cleanedItems;
  }
  return schema && typeof schema == "object"
    ? Object.fromEntries(
        Object.keys(schema)
          .sort()
          .map((item): any => [item, cleanJsonSchema(schema[item], item)]),
      )
    : schema;
};

export const sortToolDefinitions = (functions: any) =>
  Array.isArray(functions)
    ? functions
        .filter(Boolean)
        .map((item) => JSON.parse(stableStringify(cleanJsonSchema(item))))
        .sort((left, right) => {
          const leftName = left?.name || left?.function?.name || "";
          const rightName = right?.name || right?.function?.name || "";
          if (leftName < rightName) return -1;
          if (leftName > rightName) return 1;
          const leftKey = stableStringify(left);
          const rightKey = stableStringify(right);
          return leftKey < rightKey ? -1 : +(leftKey > rightKey);
        })
    : [];
