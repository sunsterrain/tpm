import * as Lodash from "lodash";
import type { ContentPart } from "../../../shared/types";

export const responsesContentTypesByRole: Record<string, any> = {
  system: ["input_text"],
  user: ["input_text", "input_image", "input_file"],
  assistant: ["output_text", "refusal"],
  tool: ["input_text", "input_image", "input_file"],
};

const ALLOWED_PART_KEYS: Record<string, any> = {
  input_text: ["type", "text"],
  input_image: ["type", "image_url", "file_id", "detail"],
  input_file: ["type", "file_id", "filename", "file_url", "file_data", "detail"],
  output_text: ["type", "text", "annotations", "logprobs"],
  refusal: ["type", "refusal"],
};

export const filterResponsesContentParts = ({
  content,
  role,
}: {
  content: ContentPart[];
  role: string;
}) => {
  if (!Array.isArray(content)) return content;
  const responsesContentTypesByRoleEntry = responsesContentTypesByRole[role] || [];
  return content
    .filter((item) => responsesContentTypesByRoleEntry.includes(item?.type))
    .map((item) =>
      Lodash.default.pickBy(
        Lodash.default.pick(item, ALLOWED_PART_KEYS[item.type]),
        (fieldValue: any) => fieldValue != null,
      ),
    );
};
