export function validateUserSettings(value2) {
  if (!Array.isArray(value2))
    throw Error("Invalid User Settings: JSON string must be an array");
  for (let index = 0; index < value2.length; index++) {
    if ("string" != typeof value2[index].name)
      throw Error(
        'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
      );
    if ("string" != typeof value2[index].label)
      throw Error(
        'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
      );
    if (value2[index].type && "string" != typeof value2[index].type)
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
      );
    if (
      value2[index].type &&
      !["text", "password", "number", "email", "enum"].includes(
        value2[index].type,
      )
    )
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
      );
  }
  return true;
}
