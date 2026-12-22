export const responsesItemAllowedFields = {
  message: ["id", "type", "role", "content", "status"],
  function_call: [
    "id",
    "type",
    "call_id",
    "name",
    "arguments",
    "status",
    "namespace",
  ],
  function_call_output: ["id", "type", "call_id", "output", "status"],
  reasoning: ["id", "type", "summary", "encrypted_content", "status"],
  code_interpreter_call: [
    "id",
    "type",
    "code",
    "container_id",
    "outputs",
    "status",
  ],
  web_search_call: ["id", "type", "action", "status"],
  file_search_call: ["id", "type", "queries", "results", "status"],
};
