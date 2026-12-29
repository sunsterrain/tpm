/** The list with the item taken out if it was in it, or added at the end if it was not. */
export const toggleInList = <Item>(items: Item[], item: Item): Item[] =>
  items.includes(item) ? items.filter((existingItem) => existingItem !== item) : [...items, item];

/** The same for a set. Returns a new set. */
export function toggleInSet<Item>(items: Set<Item>, item: Item): Set<Item> {
  const toggled = new Set(items);
  if (!toggled.delete(item)) toggled.add(item);
  return toggled;
}
