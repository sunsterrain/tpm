export function callback9(value) {
  for (var index = 1; index < arguments.length; index++) {
    var argument = arguments[index];
    for (var key in argument) value[key] = argument[key];
  }
  return value;
}
