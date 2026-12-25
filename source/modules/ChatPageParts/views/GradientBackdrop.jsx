import { CenteredRow } from "../../components/ui/CenteredRow.jsx";

import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import {
  BackdropLogo,
  CoFounderNextaseeAndAnticipalColumn,
  ITestedSoManyColumn,
} from "./GradientBackdropElements.jsx";
const alt = "Mirel Vasile";
export function GradientBackdrop({ className }) {
  return (
    <ITestedSoManyColumn
      style={{
        backgroundImage:
          "linear-gradient(239deg,rgba(50,197,255,.08),rgba(224,32,32,.07) 50%,rgba(247,181,0,.07))",
      }}
      className={joinClassNames(
        "p-7 @[1000px]:px-20 @[1000px]:py-16",
        className,
      )}
    >
      <blockquote className="text-lg sm:text-2xl text-slate-900">
        {"❝This is the best ChatGPT client and "}
        <b>I tested so many!</b>
        {" So much better than the OpenAI user interface.❞"}
      </blockquote>
      <CenteredRow gap="3">
        <BackdropLogo>
          <img
            decoding="async"
            src="/assets/landing-page/mirel-vasile.webp"
            alt={alt}
          />
        </BackdropLogo>
        <CoFounderNextaseeAndAnticipalColumn>
          <b>{alt}</b>
          <Text scale="xs" className="sm:text-base">
            Co-founder Nextasee and Anticipal
          </Text>
        </CoFounderNextaseeAndAnticipalColumn>
      </CenteredRow>
    </ITestedSoManyColumn>
  );
}
