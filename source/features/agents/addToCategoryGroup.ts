/** Agents of one category, in the shape the grouped agent lists show. */
export interface AgentCategoryGroup<Agent> {
  id: string;
  title: string;
  data: Agent[];
}

/** Puts an agent in the group of its category, and adds the group when it is not there yet. */
export function addToCategoryGroup<Agent>(
  groups: AgentCategoryGroup<Agent>[],
  category: string,
  agent: Agent,
) {
  let group = groups.find((candidate) => candidate.id === category);
  if (!group) {
    group = { id: category, title: category, data: [] };
    groups.push(group);
  }
  group.data.push(agent);
}
