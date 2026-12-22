export function replaceFirstTextPart(value, value2) {
  if (!Array.isArray(value)) return value2;
  let index = value.findIndex((item) => item.type === "text");
  return -1 === index
    ? [
        {
          type: "text",
          text: value2,
        },
        ...value,
      ]
    : value.map((item, index2) =>
        index2 === index
          ? {
              ...item,
              text: value2,
            }
          : item,
      );
}
