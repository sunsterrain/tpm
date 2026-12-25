export const normalizeToolParametersSchema = (parameters) => {
  if (
    !parameters ||
    typeof parameters != "object" ||
    Array.isArray(parameters) ||
    (!parameters.type &&
      !parameters.anyOf &&
      !parameters.oneOf &&
      !parameters.allOf)
  )
    return null;
  const parameters2 = {};
  if (parameters.type) {
    if (
      ![
        "string",
        "number",
        "integer",
        "boolean",
        "array",
        "object",
        "null",
      ].includes(String(parameters.type).toLowerCase())
    )
      return null;
    parameters2.type = parameters.type;
  }
  if (typeof parameters.description == "string") {
    parameters2.description = parameters.description;
  }
  if (typeof parameters.title == "string") {
    parameters2.title = parameters.title;
  }
  if (
    parameters.enum !== undefined &&
    Array.isArray(parameters.enum) &&
    parameters.enum.every((item) => typeof item == "string")
  ) {
    parameters2.enum = parameters.enum;
  }
  if (typeof parameters.format == "string") {
    const lowerCased = parameters.format.toLowerCase();
    if (
      {
        number: ["float", "double"],
        integer: ["int32", "int64"],
        string: ["enum", "date-time"],
      }[parameters2.type]?.includes(lowerCased)
    ) {
      parameters2.format = lowerCased;
    }
  }
  if (typeof parameters.nullable == "boolean") {
    parameters2.nullable = parameters.nullable;
  }
  if (typeof parameters.nullable == "boolean") {
    parameters2.nullable = parameters.nullable;
  }
  if (parameters.default !== undefined) {
    parameters2.default = parameters.default;
  }
  if (parameters.example !== undefined) {
    parameters2.example = parameters.example;
  }
  if (
    parameters.minLength !== undefined &&
    typeof parameters.minLength == "string" &&
    /^\d+$/.test(parameters.minLength)
  ) {
    parameters2.minLength = parameters.minLength;
  }
  if (
    parameters.maxLength !== undefined &&
    typeof parameters.maxLength == "string" &&
    /^\d+$/.test(parameters.maxLength)
  ) {
    parameters2.maxLength = parameters.maxLength;
  }
  if (typeof parameters.pattern == "string") {
    parameters2.pattern = parameters.pattern;
  }
  if (typeof parameters.minimum == "number") {
    parameters2.minimum = parameters.minimum;
  }
  if (typeof parameters.maximum == "number") {
    parameters2.maximum = parameters.maximum;
  }
  ["anyOf", "oneOf", "allOf"].forEach((item) => {
    if (Array.isArray(parameters[item])) {
      const filtered = parameters[item]
        .map((parameters) => normalizeToolParametersSchema(parameters))
        .filter(Boolean);
      if (filtered.length > 0) {
        parameters2[item] = filtered;
      }
    }
  });
  if (parameters.type === "object") {
    if (
      typeof parameters.minProperties == "string" &&
      /^\d+$/.test(parameters.minProperties)
    ) {
      parameters2.minProperties = parameters.minProperties;
    }
    if (
      typeof parameters.maxProperties == "string" &&
      /^\d+$/.test(parameters.maxProperties)
    ) {
      parameters2.maxProperties = parameters.maxProperties;
    }
    if (
      Array.isArray(parameters.propertyOrdering) &&
      parameters.propertyOrdering.every((item) => typeof item == "string")
    ) {
      parameters2.propertyOrdering = parameters.propertyOrdering;
    }
    parameters2.properties = {};
    Object.keys(parameters.properties || {}).forEach((propertyKey) => {
      const toolParametersSchema = normalizeToolParametersSchema(
        parameters.properties[propertyKey],
      );
      if (toolParametersSchema) {
        parameters2.properties[propertyKey] = toolParametersSchema;
      }
    });
    if (
      Array.isArray(parameters.required) &&
      parameters.required.every((item) => typeof item == "string")
    ) {
      parameters2.required = parameters.required.filter(
        (item) => parameters2.properties[item],
      );
    }
  }
  if (parameters.type === "array") {
    if (
      typeof parameters.minItems == "string" &&
      /^\d+$/.test(parameters.minItems)
    ) {
      parameters2.minItems = parameters.minItems;
    }
    if (
      typeof parameters.maxItems == "string" &&
      /^\d+$/.test(parameters.maxItems)
    ) {
      parameters2.maxItems = parameters.maxItems;
    }
    parameters2.items = normalizeToolParametersSchema(parameters.items) || {};
  }
  return Object.keys(parameters2).length > 0 ? parameters2 : null;
};
