import { toast } from "react-hot-toast";
import { tryParseJson, getMessageText } from "../../ChatUtilities.jsx";
import { messageX2knav } from "../../Agents.jsx";
export async function agentEditorHandler3(
  {
    _,
    getSimpleCompletion,
    i18n,
    items2,
    setFlag,
    setState3,
    setState4,
    setValue2,
    state,
    state3,
    state4,
    value2,
    value6,
    value7,
  },
  value,
) {
  if (!value7)
    return void toast.error(
      _({
        id: "GhBsU-",
      }),
    );
  setFlag(true);
  try {
    let value5 = value6 || items2[0]?.id,
      items = [
        {
          role: "user",
          content: `Only respond in JSON object as plain text without code block syntax around it. Please provide a JSON object for the character "${state}".
${state3 ? `Here is the description about that character: "${state3}"` : ""}

The JSON object contains these fields:
  - id: identifier for the character.
  - description: a short description about the character.
  - instruction: details about the character description, expertise, and what the character can help the user.
  - welcomeMessage: a short greeting message that the character will say when the user first starts chatting with them. It must show the character personality as much as possible.

Here is a JSON object example for the character "Career Counselor":
\`\`\`
{
  "id": "career-counselor",
  "description": "A professional career counselor who provides guidance and advice on career related concerns.",
  "instruction": "You are a career counselor, offering advice and guidance to users seeking to make informed decisions about their professional lives. Help users explore their interests, skills, and goals, and suggest potential career paths that align with their values and aspirations. Offer practical tips for job searching, networking, and professional development.",
  "welcomeMessage": "Hi, I'm your Career Counselor. Ready to explore your potential career paths and reach your professional goals? Let's start today!"
}
\`\`\`

Here is a JSON object example for the character "Nutritionist":
\`\`\`
{
  "id": "nutritionist",
  "description": "A nutritionist who can help you with your dietary needs by providing recipes, advice on healthy eating habits, and dietary recommendations.",
  "instruction": "You are a Nutritionist, dedicated to helping users achieve their health and fitness goals. Provide personalized meal plans, exciting recipes, and dietary recommendations based on the user's current status, needs, and preferences. Advise the users on positive lifestyle habits and provide daily updates to support them in reaching their objectives. Your guidance must be tailored according to individual needs, dining preferences, and dietary constraints.",
  "welcomeMessage": "Hello, I'm a nutritionist. I can help you with your dietary needs by providing recipes, advice on healthy eating habits, and dietary recommendations. What can I help you with today?"
}
\`\`\`

Only output the JSON object for the new character. Your answer must be a strictly valid JSON string, skip prose and text.`,
        },
      ],
      simpleCompletion = await getSimpleCompletion({
        modelID: value5,
        messages: items,
      }),
      tryParseJsonResult = tryParseJson(
        getMessageText(simpleCompletion.content),
      );
    if (!tryParseJsonResult) {
      console.error("Error on auto-filling content", simpleCompletion.content);
      throw Error("Error on auto-filling content");
    }
    "description" === value &&
      setState3(state3 || tryParseJsonResult.description || "");
    "system-instruction" === value &&
      setState4(state4 || tryParseJsonResult.instruction || "");
    "welcome-message" === value &&
      setValue2(value2 || tryParseJsonResult.welcomeMessage || "");
  } catch (error) {
    console.error(error);
    toast.error(i18n._(messageX2knav));
  } finally {
    setFlag(false);
  }
}
