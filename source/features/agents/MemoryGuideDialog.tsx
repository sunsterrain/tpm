import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { MemoryExplanationCard } from "./ui/MemoryExplanationCard.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { MemoryScopeBadge } from "./ui/MemoryScopeBadge.tsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { ResponsiveInfoCard } from "./ui/ResponsiveInfoCard.tsx";
import { ContainedCardImage } from "./ui/ContainedCardImage.tsx";
import { FeatureBlurb } from "./ui/FeatureBlurb.tsx";
import { UserFilledIcon } from "../../shared/icons/UserFilledIcon.tsx";
import { EnableMemoryCard } from "./MemoriesElements.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface MemoryGuideDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  enableGlobal: boolean;
  enableMemories: () => void;
}

export function MemoryGuideDialog({
  isOpen,
  setIsOpen,
  enableGlobal,
  enableMemories,
}: MemoryGuideDialogProps) {
  return (
    <AppDialog
      data-element-id="memory-guide-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      size="5xl"
    >
      <ContainerBox space="6" antialiased spaceAt600="8">
        <Stack textAlign="center" weight="semibold" textSize="2xl">
          <Trans id="WB5-dc" /* How memory works */ />
        </Stack>
        <MemoryExplanationCard>
          <Row align="start" gap="3">
            <MemoryScopeBadge fill="accent">
              <BookmarkRibbonIcon size="4" />
            </MemoryScopeBadge>
            <Stack minZero space="1.5">
              <Paragraph scale="lg" weight="semibold">
                <Trans id="mtJyb2" /* AI remembers useful details */ />
              </Paragraph>
              <Paragraph maxWidth="4xl" tone="body">
                <Trans
                  id="bBae9-" /* AI models identify relevant facts and notes throughout your conversations and save them fo... */
                />
              </Paragraph>
            </Stack>
          </Row>
        </MemoryExplanationCard>
        <Stack space="3" textSize="base" spaceAt600="4">
          <Paragraph scale="lg" weight="semibold">
            <Trans id="lVnbh6" /* Choose where memories are available */ />
          </Paragraph>
          <ResponsiveGrid
            columns={{
              base: 1,
              "@600": 3,
            }}
            gap={{
              base: 3,
              "@600": 4,
            }}
          >
            <ResponsiveInfoCard>
              <ContainedCardImage
                src="/assets/memory/global-memory.svg"
                alt={""}
                aria-hidden="true"
              />
              <FeatureBlurb title={<Trans id="MqHdML" /* Global memory */ />}>
                <Trans id="XrtzXD" /* Shared across all chats, agents, and projects. */ />
              </FeatureBlurb>
            </ResponsiveInfoCard>
            <ResponsiveInfoCard>
              <ContainedCardImage
                src="/assets/memory/agent-memory.svg"
                alt={""}
                aria-hidden="true"
              />
              <FeatureBlurb title={<Trans id="Ly46Ke" /* Agent scoped memory */ />}>
                <Trans id="5YWVdq" /* Private to each agent for separate work histories. */ />
              </FeatureBlurb>
            </ResponsiveInfoCard>
            <ResponsiveInfoCard>
              <ContainedCardImage
                src="/assets/memory/project-memory.svg"
                alt={""}
                aria-hidden="true"
              />
              <FeatureBlurb title={<Trans id="S57Hbx" /* Project scoped memory */ />}>
                <Trans id="K9eg3N" /* Shared by every chat within the same project folder. */ />
              </FeatureBlurb>
            </ResponsiveInfoCard>
          </ResponsiveGrid>
        </Stack>
        <MemoryExplanationCard>
          <Row align="start" gap="3">
            <MemoryScopeBadge className="bg-emerald-600">
              <UserFilledIcon size="4" aria-hidden="true" />
            </MemoryScopeBadge>
            <Stack minZero space="1.5">
              <Paragraph scale="lg" weight="semibold">
                <Trans id="i2Hs-t" /* You stay in control */ />
              </Paragraph>
              <Paragraph tone="body">
                <Trans
                  id="vn-1xP" /* Review and delete saved memories at any time. Agent and project memory can also be disable... */
                />
              </Paragraph>
            </Stack>
          </Row>
        </MemoryExplanationCard>
        {enableGlobal ? null : (
          <EnableMemoryCard>
            <ThemedButton
              data-element-id="memory-guide-enable-button"
              onClick={() => {
                enableMemories();
                setIsOpen(false);
              }}
            >
              <Trans id="Vhf_iw" /* Enable memory */ />
            </ThemedButton>
          </EnableMemoryCard>
        )}
      </ContainerBox>
    </AppDialog>
  );
}
