import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  FeatureGrid,
  ContentSectionClassNameTitleSectionClassNameView,
  ChatPageView3,
  ChatPageView2,
  ChatPageView,
} from "../../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { ModelComparisonDemo } from "../ModelComparisonDemo.jsx";
import { ConnectorSetupDemo } from "../ConnectorSetupDemo.jsx";
import { AlternatingArrows } from "../AlternatingArrows.jsx";
import { DeepResearchDemo } from "../DeepResearchDemo.jsx";
export function renderLandingTrustpilotReviewLink({ m, p, ctaText }) {
  return (
    <section className="space-y-10">
      <div
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #e6f4ff 20%, #cce7ff 30%, #99d1ff 50%, #66baff 70%, #339cff 90%, #0080ff 100%)",
        }}
        className="p-4 sm:p-8 rounded-[30px] space-y-10"
      >
        <div className="grid grid-cols-1 @[700px]:grid-cols-2 justify-between gap-10 max-w-6xl mx-auto">
          <div className="flex flex-col gap-4">
            <h2 className="text-start text-5xl sm:text-6xl font-semibold">
              <Trans
                id="4IY4DM"
                components={{
                  0: (
                    <span
                      style={{
                        color: "#3b82f6",
                        backgroundImage:
                          "linear-gradient(-45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                        WebkitTextFillColor: "transparent",
                      }}
                      className="bg-clip-text text-transparent inline-block"
                    />
                  ),
                }}
              />
            </h2>
          </div>
          <div className="cursor-default text-start flex flex-col gap-2">
            <span className="w-24 block shrink-0">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/five-stars-trustpilot.svg"
              />
            </span>
            <blockquote className="text-slate-800 leading-6 text-base tracking-tight">
              {
                "My experience with TypingMind has been nothing but excellent... It is easy to use for the novice user and"
              }{" "}
              <b>has powerful features for advanced users.</b>
            </blockquote>
            <span className="flex items-center gap-2 text-sm">
              <cite className="text-slate-600 not-italic">— Brad Nickel</cite>
              <a
                data-element-id="landing-trustpilot-review-link"
                href="https://www.trustpilot.com/reviews/65da3b4692c1f432e0f9f207"
                target="_blank"
              >
                <span className="w-20 block">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/assets/landing-page/trustpilot-logo.webp"
                  />
                </span>
              </a>
            </span>
          </div>
        </div>
        <FeatureGrid className="grid-cols-1 @[600px]:grid-cols-2 @[1000px]:grid-cols-6 auto-rows-[23rem]">
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "G18e0q",
            })}
            description={m({
              id: "njg-BX",
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="overflow-hidden h-fit"
          >
            <ModelComparisonDemo />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "ErPvAm",
            })}
            description={m({
              id: "bToK0Y",
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ConnectorSetupDemo />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "g0_9nA",
            })}
            description={m({
              id: "Asmfs-",
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ChatPageView3 />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "FhGCGH",
            })}
            description={m({
              id: "17Rfx6",
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ChatPageView2 />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "pksnXc",
            })}
            description={m({
              id: "UUKw3Y",
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <AlternatingArrows />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "vRhbf9",
            })}
            description={m({
              id: "FlJbjT",
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ChatPageView />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={m({
              id: "56hzfZ",
            })}
            description={m({
              id: "nYtA-9",
            })}
            className="@[600px]:col-span-2 @[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <DeepResearchDemo />
          </ContentSectionClassNameTitleSectionClassNameView>
        </FeatureGrid>
      </div>
      <div className="flex items-center justify-center mx-auto w-full">
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="deep-research"
          onClick={p}
          className="group w-fit"
        >
          {ctaText ||
            m({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </div>
    </section>
  );
}
