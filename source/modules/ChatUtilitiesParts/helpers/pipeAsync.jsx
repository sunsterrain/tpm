export const pipeAsync = (items) => (initialValue) =>
  items.reduce(
    async (accumulator, item) => item(await accumulator),
    initialValue,
  );
