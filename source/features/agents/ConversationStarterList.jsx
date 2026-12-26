import { NoneText } from "./ui/NoneText.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { BorderedCard } from "./ui/BorderedCard.jsx";

/** The questions offered at the start of a chat with the agent. */
export function ConversationStarterList({ character }) {
  return (
    <Column pb="5" gap="5">
      {character.conversationStarters?.length ? (
        <Stack space="4">
          {character.conversationStarters.map((conversationStarter, index) => (
            <BorderedCard key={conversationStarter.id}>
              <div>
                <Paragraph mt="1">{conversationStarter.text}</Paragraph>
              </div>
            </BorderedCard>
          ))}
        </Stack>
      ) : (
        <NoneText as="div" />
      )}
    </Column>
  );
}
