import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  FeatureGrid,
  ContentSectionClassNameTitleSectionClassNameView,
  DelayView,
} from "../../ChatPage.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { ReverseDurationView } from "../ReverseDurationView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { GradientDot } from "../../components/common/GradientDot.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { SquareBox20 } from "../../components/common/SquareBox20.jsx";
import { SquareBox40 } from "../../components/common/SquareBox40.jsx";
export function LandingBuyLicenseButton({ p: value, ctaText, m: callback }) {
  return (
    <Stack px="4" pxSm="6" pxLg="8" mx="auto" space="10" spaceSm="16">
      <Stack align="center" mx="auto" layout="column" gap="4">
        <Stack
          fitWidth
          layout="row"
          align="center"
          justify="center"
          gap="2"
          px="3"
          py="1"
          rounded="full"
          className="ring-1 ring-slate-300"
          textSize="sm"
          weight="medium"
        >
          <GradientDot />
          <Trans id="8ZThxJ" />
        </Stack>
        <Text
          as="h2"
          scale="xl3"
          className="sm:text-5xl"
          weight="semibold"
          layout="center"
        >
          <Trans
            id="AQ-gYl"
            components={{
              0: <Text inlineBlock />,
            }}
          />
        </Text>
        <Text as="p" className="text-slate-700" scale="base">
          <Trans id="T3k0W8" />
        </Text>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="customer-count"
          onClick={value}
          className="group w-fit"
        >
          {ctaText ||
            callback({
              id: "Wc4YZZ",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Stack>
      <FeatureGrid>
        <ContentSectionClassNameTitleSectionClassNameView
          title={callback({
            id: "hOiMDD",
          })}
          description={callback({
            id: "8EPs3C",
          })}
          contentSectionClassName="flex items-center justify-center mx-auto overflow-hidden w-full h-full"
          className="col-span-1 overflow-hidden"
        >
          <Stack
            position="relative"
            className="w-[400px]"
            squareAspect
            layout="row"
            align="center"
            justify="center"
          >
            <img
              loading="lazy"
              decoding="async"
              className="absolute self-center mx-auto inset-0 w-[300px] aspect-square -z-0 opacity-30"
              src="/assets/landing-page/MnchKmmaK.webp"
            />
            <span className="w-8 h-8 rounded-lg overflow-hidden relative z-10">
              <img loading="lazy" decoding="async" src="/logo.png" />
            </span>
            <ReverseDurationView radius={50} duration={20}>
              <SquareBox20>
                <SpriteImage
                  src="/assets/landing-page/openrouter-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox20>
              <SquareBox20>
                <SpriteImage
                  src="/assets/landing-page/mistra-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox20>
              <SquareBox20>
                <SpriteImage
                  src="/assets/landing-page/meta-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox20>
            </ReverseDurationView>
            <ReverseDurationView
              radius={100}
              duration={10}
              orbitClassName="border-slate-200"
            >
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/openai-gpt-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/google-gemini-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/claude-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/deepseek-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
            </ReverseDurationView>
            <ReverseDurationView
              radius={150}
              duration={25}
              orbitClassName="border-slate-100"
            >
              <Stack
                className="w-[20px]"
                squareAspect
                rounded="md"
                overflow="hidden"
              >
                <SpriteImage
                  src="/assets/landing-page/replit-logo.webp"
                  className="block w-full h-full"
                />
              </Stack>
              <Stack
                className="w-[20px]"
                squareAspect
                rounded="md"
                overflow="hidden"
              >
                <SpriteImage
                  src="/assets/landing-page/qwen-logo.webp"
                  className="block w-full h-full"
                />
              </Stack>
            </ReverseDurationView>
          </Stack>
        </ContentSectionClassNameTitleSectionClassNameView>
        <ContentSectionClassNameTitleSectionClassNameView
          title={callback({
            id: "VKHfTO",
          })}
          className="col-span-1"
          description={callback({
            id: "3uPmxM",
          })}
          contentSectionClassName="overflow-hidden h-fit"
        >
          <Stack className="w-2/3" squareAspect overflow="hidden" mx="auto">
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/no-monthly-fee.webp"
            />
          </Stack>
        </ContentSectionClassNameTitleSectionClassNameView>
        <ContentSectionClassNameTitleSectionClassNameView
          title={callback({
            id: "AqvbUg",
          })}
          className="col-span-1"
          description={callback({
            id: "iz6kHk",
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center h-fit w-fit mx-auto"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/privacy-first-local-storage-chat.webp"
              alt={callback({
                id: "895Ba6",
              })}
            />
          </Stack>
        </ContentSectionClassNameTitleSectionClassNameView>
        <ContentSectionClassNameTitleSectionClassNameView
          title={callback({
            id: "Q9JgY7",
          })}
          className="col-span-1"
          description={callback({
            id: "7K1Yjn",
          })}
          contentSectionClassName="overflow-hidden mx-auto w-fit"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/many-powerful-features.webp"
              alt={callback({
                id: "Q9JgY7",
              })}
            />
          </Stack>
        </ContentSectionClassNameTitleSectionClassNameView>
        <ContentSectionClassNameTitleSectionClassNameView
          title={callback({
            id: "lMdUc4",
          })}
          className="col-span-1"
          description={callback({
            id: "qdbGgI",
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/smart-ai-agents.webp"
              alt={callback({
                id: "vCiOeW",
              })}
            />
          </Stack>
        </ContentSectionClassNameTitleSectionClassNameView>
        <ContentSectionClassNameTitleSectionClassNameView
          title={callback({
            id: "cEQHs-",
          })}
          className="col-span-1"
          contentSectionClassName="h-full overflow-hidden flex justify-center mx-auto my-6 mx-4"
          description={callback({
            id: "cGrG-3",
          })}
        >
          <DelayView>
            {[
              "web-search",
              "perplexity",
              "stable-diffusion",
              "dall-e",
              "mermaid-diagram",
              "interactive-canvas",
            ].map((item, index) => (
              <div className="w-[250px] aspect-[1158/280]" key={index}>
                <img
                  loading="lazy"
                  decoding="async"
                  src={`/assets/landing-page/${item}.webp`}
                />
              </div>
            ))}
          </DelayView>
        </ContentSectionClassNameTitleSectionClassNameView>
      </FeatureGrid>
    </Stack>
  );
}
