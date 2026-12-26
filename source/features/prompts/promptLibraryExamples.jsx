import { PromptLibraryIcon } from "../../shared/icons/PromptLibraryIcon.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { ExampleQuote } from "./ui/ExampleQuote.jsx";
import { LOCAL_DATE_VARIABLE } from "./promptsPageHelpers.ts";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { TagIcon } from "../../shared/icons/TagIcon.jsx";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.jsx";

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
        <Trans id="pj8DgC" /* You can mention multiple agents using queue syntax: */ />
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
