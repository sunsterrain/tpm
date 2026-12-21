export let isAgentPinned = ({ character, characterSettings }) =>
  characterSettings[character.id] &&
  "boolean" == typeof characterSettings[character.id]?.pinned
    ? characterSettings[character.id].pinned
    : character.pinned;
