export const pipeAsync = (items) => (value2) =>
  items.reduce(async (accumulator, item) => item(await accumulator), value2);
