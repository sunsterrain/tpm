export const isAgentPinned = ({ character, characterSettings }) =>
  characterSettings[character.id] &&
  typeof characterSettings[character.id]?.pinned == "boolean"
    ? characterSettings[character.id].pinned
    : character.pinned;
