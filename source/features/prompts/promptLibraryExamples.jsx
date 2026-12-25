import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { StrokePath } from "../../shared/ui/StrokePath.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { ExampleQuote } from "../../shared/ui/text/ExampleQuote.jsx";
import { LOCAL_DATE_VARIABLE } from "./settingsHelpers.js";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { TagIcon } from "../../shared/icons/TagIcon.jsx";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.jsx";

export function PencilSparkleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M2.75,15.25s3.599-.568,4.546-1.515c.947-.947,7.327-7.327,7.327-7.327,.837-.837,.837-2.194,0-3.03-.837-.837-2.194-.837-3.03,0,0,0-6.38,6.38-7.327,7.327s-1.515,4.546-1.515,4.546h0Z" />
        <path
          d="M5.493,3.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path
          d="M16.658,12.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="7.75"
          cy="1.75"
          r=".75"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </SvgIcon>
  );
}

export const promptEditorExamples = [
  {
    id: "queue",
    title: {
      id: "XBxqtW" /* How to Use Queue for Prompt Chaining */,
    },
    content: [
      <span key="1">
        <Trans
          id="PP85h2"
          /* Use <0>----</0> (four dashes) to separate different sections of a queue */ components={{
            0: <Text tone="success" />,
          }}
        />
      </span>,
      <>
        <Trans id="frYjym" /* Example: */ />
        <ExampleQuote>
          <span>
            <Trans id="6cmFaV" /* Task 1: Complete the report */ />
          </span>
          ----
          <span>
            <Trans id="Bl_oSd" /* Task 2: Schedule a meeting */ />
          </span>
        </ExampleQuote>
      </>,
    ],
  },
  {
    id: "agents",
    title: {
      id: "BaiIe5" /* How to Mention AI Agents */,
    },
    content: [
      <>
        <Trans
          id="xZQmAy"
          /* Use <0>@[Agent Name]</0> to add a specific AI agent into the conversation */ components={{
            0: <Text tone="success" />,
          }}
        />
      </>,
      <>
        <Trans id="frYjym" /* Example: */ />
        <ExampleQuote>
          <Trans
            id="nsvL1-" /* Hey @[Marketing Expert], can you help create a business plan for this quarter? */
          />
        </ExampleQuote>
      </>,
      <>
        <Trans
          id="pj8DgC" /* You can mention multiple agents using queue syntax: */
        />
        <ExampleQuote>
          <span>
            <Trans
              id="vDaD-J" /* @[Research Analyst], what is the recent data on smartphone sales? */
            />
          </span>
          ----
          <span>
            <Trans
              id="Kl0972" /* @[Marketing Expert], based on the data, propose a marketing strategy. */
            />
          </span>
        </ExampleQuote>
      </>,
    ],
  },
  {
    id: "variables",
    title: {
      id: "y-RYZ1" /* Template Variables */,
    },
    content: [
      <>
        <span>
          <Trans id="KNAO8j" /* Your custom variables: */ />
        </span>
        <Text ps="3" block>
          <Trans
            id="vA-O22"
            /* Use <0>{CUSTOM_VARIABLE_SAMPLE}</0> for dynamic content in templates */ values={{
              CUSTOM_VARIABLE_SAMPLE: "{{variable name}}",
            }}
            components={{
              0: <Text tone="success" />,
            }}
          />
        </Text>
        <Text ps="3" block>
          <Trans id="frYjym" /* Example: */ />
          <ExampleQuote>
            <Trans
              id="fy8YiF"
              /* I want you to act as an English pronunciation assistant. My first sentence is: <0>{CUSTOM_... */ values={{
                CUSTOM_VARIABLE_EXAMPLE: "{{your content}}",
              }}
              components={{
                0: <Text tone="success" />,
              }}
            />
          </ExampleQuote>
        </Text>
      </>,
      <>
        <span>
          <Trans id="LUtQ1M" /* System variables: */ />
        </span>
        <Text ps="3" block>
          <Trans
            id="Zi1WCC"
            /* Use the exact variable <0>{LOCAL_DATE_VARIABLE}</0> to allow the AI to retrieve the curren... */ values={{
              LOCAL_DATE_VARIABLE,
            }}
            components={{
              0: <Text tone="success" />,
            }}
          />
        </Text>
        <Text ps="3" block>
          <Trans id="frYjym" /* Example: */ />
          <ExampleQuote>
            <Trans
              id="CWoc--"
              /* Get all my meetings this week from Google Calendar. Today's date is: <0>{LOCAL_DATE_VARIAB... */ values={{
                LOCAL_DATE_VARIABLE,
              }}
              components={{
                0: <Text tone="success" />,
              }}
            />
          </ExampleQuote>
        </Text>
      </>,
    ],
  },
];

export function PromptLibraryIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <rect
          height="5.5"
          width="12.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="2.75"
          y="2.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.75"
          x2="15.25"
          y1="11.75"
          y2="11.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.75"
          x2="15.25"
          y1="15.25"
          y2="15.25"
        />
      </g>
    </SvgIcon>
  );
}

export const promptLibraryEmptyActions = [
  {
    icon: PromptLibraryIcon,
    label: <Trans id="0BhNkX" /* Reusable Prompts */ />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: ChatbotIcon,
    label: <Trans id="0vfjkE" /* Variables Support */ />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: TagIcon,
    label: <Trans id="V6NfNx" /* Organize with Tags */ />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: StarFilledIcon,
    label: <Trans id="1y5cY9" /* Quick Favorites */ />,
    gradient: "from-amber-400 to-orange-500",
  },
];
