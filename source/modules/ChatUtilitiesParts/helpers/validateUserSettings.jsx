export function validateUserSettings(userSettings) {
  if (!Array.isArray(userSettings))
    throw Error("Invalid User Settings: JSON string must be an array");
  for (let index = 0; index < userSettings.length; index++) {
    if (typeof userSettings[index].name != "string")
      throw Error(
        'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
      );
    if (typeof userSettings[index].label != "string")
      throw Error(
        'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
      );
    if (userSettings[index].type && typeof userSettings[index].type != "string")
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
      );
    if (
      userSettings[index].type &&
      !["text", "password", "number", "email", "enum"].includes(
        userSettings[index].type,
      )
    )
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
      );
  }
  return true;
}
