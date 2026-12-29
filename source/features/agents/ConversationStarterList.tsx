import { NoneText } from "./ui/NoneText.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { BorderedCard } from "./ui/BorderedCard.tsx";
import type { Agent } from "../../shared/types";

/** The questions offered at the start of a chat with the agent. */
export function ConversationStarterList({ character }: { character: Agent }) {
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
