import type { ToolParameterSchema } from "../../../shared/types";
const SUPPORTED_FORMATS: Record<string, string[]> = {
  number: ["float", "double"],
  integer: ["int32", "int64"],
  string: ["enum", "date-time"],
};

export const normalizeToolParametersSchema = (
  parameters: ToolParameterSchema | null | undefined,
) => {
  if (
    !parameters ||
    typeof parameters != "object" ||
    Array.isArray(parameters) ||
    (!parameters.type && !parameters.anyOf && !parameters.oneOf && !parameters.allOf)
  )
    return null;
  const schema: Record<string, any> = {};
  if (parameters.type) {
    if (
      !["string", "number", "integer", "boolean", "array", "object", "null"].includes(
        String(parameters.type).toLowerCase(),
      )
    )
      return null;
    schema.type = parameters.type;
  }
  if (typeof parameters.description == "string") {
    schema.description = parameters.description;
  }
  if (typeof parameters.title == "string") {
    schema.title = parameters.title;
  }
  if (
    parameters.enum !== undefined &&
    Array.isArray(parameters.enum) &&
    parameters.enum.every((item: any) => typeof item == "string")
  ) {
    schema.enum = parameters.enum;
  }
  if (typeof parameters.format == "string") {
    const lowerCased = parameters.format.toLowerCase();
    if (SUPPORTED_FORMATS[schema.type]?.includes(lowerCased)) {
      schema.format = lowerCased;
    }
  }
  if (typeof parameters.nullable == "boolean") {
    schema.nullable = parameters.nullable;
  }
  if (typeof parameters.nullable == "boolean") {
    schema.nullable = parameters.nullable;
  }
  if (parameters.default !== undefined) {
    schema.default = parameters.default;
  }
  if (parameters.example !== undefined) {
    schema.example = parameters.example;
  }
  if (
    parameters.minLength !== undefined &&
    typeof parameters.minLength == "string" &&
    /^\d+$/.test(parameters.minLength)
  ) {
    schema.minLength = parameters.minLength;
  }
  if (
    parameters.maxLength !== undefined &&
    typeof parameters.maxLength == "string" &&
    /^\d+$/.test(parameters.maxLength)
  ) {
    schema.maxLength = parameters.maxLength;
  }
  if (typeof parameters.pattern == "string") {
    schema.pattern = parameters.pattern;
  }
  if (typeof parameters.minimum == "number") {
    schema.minimum = parameters.minimum;
  }
  if (typeof parameters.maximum == "number") {
    schema.maximum = parameters.maximum;
  }
  ["anyOf", "oneOf", "allOf"].forEach((item) => {
    if (Array.isArray(parameters[item])) {
      const variants = parameters[item]
        .map((parameters) => normalizeToolParametersSchema(parameters))
        .filter(Boolean);
      if (variants.length > 0) {
        schema[item] = variants;
      }
    }
  });
  if (parameters.type === "object") {
    if (typeof parameters.minProperties == "string" && /^\d+$/.test(parameters.minProperties)) {
      schema.minProperties = parameters.minProperties;
    }
    if (typeof parameters.maxProperties == "string" && /^\d+$/.test(parameters.maxProperties)) {
      schema.maxProperties = parameters.maxProperties;
    }
    if (
      Array.isArray(parameters.propertyOrdering) &&
      parameters.propertyOrdering.every((item: any) => typeof item == "string")
    ) {
      schema.propertyOrdering = parameters.propertyOrdering;
    }
    schema.properties = {};
    Object.keys(parameters.properties || {}).forEach((propertyKey) => {
      const toolParametersSchema = normalizeToolParametersSchema(
        parameters.properties![propertyKey],
      );
      if (toolParametersSchema) {
        schema.properties[propertyKey] = toolParametersSchema;
      }
    });
    if (
      Array.isArray(parameters.required) &&
      parameters.required.every((item: any) => typeof item == "string")
    ) {
      schema.required = parameters.required.filter((item: any) => schema.properties[item]);
    }
  }
  if (parameters.type === "array") {
    if (typeof parameters.minItems == "string" && /^\d+$/.test(parameters.minItems)) {
      schema.minItems = parameters.minItems;
    }
    if (typeof parameters.maxItems == "string" && /^\d+$/.test(parameters.maxItems)) {
      schema.maxItems = parameters.maxItems;
    }
    schema.items = normalizeToolParametersSchema(parameters.items) || {};
  }
  return Object.keys(schema).length > 0 ? schema : null;
};
