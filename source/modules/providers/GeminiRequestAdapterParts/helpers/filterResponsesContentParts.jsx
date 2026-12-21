import * as Lodash from "lodash";
export let responsesContentTypesByRole = {
  system: ["input_text"],
  user: ["input_text", "input_image", "input_file"],
  assistant: ["output_text", "refusal"],
  tool: ["input_text", "input_image", "input_file"],
};
let options2 = {
  input_text: ["type", "text"],
  input_image: ["type", "image_url", "file_id", "detail"],
  input_file: [
    "type",
    "file_id",
    "filename",
    "file_url",
    "file_data",
    "detail",
  ],
  output_text: ["type", "text", "annotations", "logprobs"],
  refusal: ["type", "refusal"],
};
export let filterResponsesContentParts = ({ content, role }) => {
  if (!Array.isArray(content)) return content;
  let responsesContentTypesByRoleEntry =
    responsesContentTypesByRole[role] || [];
  return content
    .filter((item) => responsesContentTypesByRoleEntry.includes(item?.type))
    .map((item) =>
      Lodash.default.pickBy(
        Lodash.default.pick(item, options2[item.type]),
        (value) => null != value,
      ),
    );
};
