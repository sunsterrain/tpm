export const buildUserProfilePrompt = (props) => `
<USER_PROFILE name="${props?.name}">
<DESCRIPTION>
This is the profile of the current user you are talking with. Use the information in this profile to personalize the conversation where needed.
</DESCRIPTION>
<PROFILE_DETAILS>
${props.information || "(Empty)"}
</PROFILE_DETAILS>
<RESPONSE_INSTRUCTION>
${props.customInstruction || "(Empty)"}
</RESPONSE_INSTRUCTION>
</USER_PROFILE>
`;
