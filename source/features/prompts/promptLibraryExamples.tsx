import { PromptLibraryIcon } from "../../shared/icons/PromptLibraryIcon.tsx";
import { Trans } from "@lingui/react";

import { ExampleQuote } from "./ui/ExampleQuote.tsx";
import { LOCAL_DATE_VARIABLE } from "./promptsPageHelpers.ts";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.tsx";
import { TagIcon } from "../../shared/icons/TagIcon.tsx";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.tsx";

export const promptEditorExamples = [
  {
    id: "queue",
    title: {
      id: "How to Use Queue for Prompt Chaining",
    },
    content: [
      <span key="1">
        <Trans
          id="Use <0>----</0> (four dashes) to separate different sections of a queue"
          components={{
            0: <span className="text-green-600" />,
          }}
        />
      </span>,
      <>
        <Trans id="Example:" />
        <ExampleQuote>
          <span>
            <Trans id="Task 1: Complete the report" />
          </span>
          ----
          <span>
            <Trans id="Task 2: Schedule a meeting" />
          </span>
        </ExampleQuote>
      </>,
    ],
  },
  {
    id: "agents",
    title: {
      id: "How to Mention AI Agents",
    },
    content: [
      <>
        <Trans
          id="Use <0>@[Agent Name]</0> to add a specific AI agent into the conversation"
          components={{
            0: <span className="text-green-600" />,
          }}
        />
      </>,
      <>
        <Trans id="Example:" />
        <ExampleQuote>
          <Trans id="Hey @[Marketing Expert], can you help create a business plan for this quarter?" />
        </ExampleQuote>
      </>,
      <>
        <Trans id="You can mention multiple agents using queue syntax:" />
        <ExampleQuote>
          <span>
            <Trans id="@[Research Analyst], what is the recent data on smartphone sales?" />
          </span>
          ----
          <span>
            <Trans id="@[Marketing Expert], based on the data, propose a marketing strategy." />
          </span>
        </ExampleQuote>
      </>,
    ],
  },
  {
    id: "variables",
    title: {
      id: "Template Variables",
    },
    content: [
      <>
        <span>
          <Trans id="Your custom variables:" />
        </span>
        <span className="ps-3 block">
          <Trans
            id="Use <0>{CUSTOM_VARIABLE_SAMPLE}</0> for dynamic content in templates"
            values={{
              CUSTOM_VARIABLE_SAMPLE: "{{variable name}}",
            }}
            components={{
              0: <span className="text-green-600" />,
            }}
          />
        </span>
        <span className="ps-3 block">
          <Trans id="Example:" />
          <ExampleQuote>
            <Trans
              id="I want you to act as an English pronunciation assistant. My first sentence is: <0>{CUSTOM_VARIABLE_EXAMPLE}</0>"
              values={{
                CUSTOM_VARIABLE_EXAMPLE: "{{your content}}",
              }}
              components={{
                0: <span className="text-green-600" />,
              }}
            />
          </ExampleQuote>
        </span>
      </>,
      <>
        <span>
          <Trans id="System variables:" />
        </span>
        <span className="ps-3 block">
          <Trans
            id="Use the exact variable <0>{LOCAL_DATE_VARIABLE}</0> to allow the AI to retrieve the current date."
            values={{
              LOCAL_DATE_VARIABLE,
            }}
            components={{
              0: <span className="text-green-600" />,
            }}
          />
        </span>
        <span className="ps-3 block">
          <Trans id="Example:" />
          <ExampleQuote>
            <Trans
              id="Get all my meetings this week from Google Calendar. Today's date is: <0>{LOCAL_DATE_VARIABLE}</0>"
              values={{
                LOCAL_DATE_VARIABLE,
              }}
              components={{
                0: <span className="text-green-600" />,
              }}
            />
          </ExampleQuote>
        </span>
      </>,
    ],
  },
];

export const promptLibraryEmptyActions = [
  {
    icon: PromptLibraryIcon,
    label: <Trans id="Reusable Prompts" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: ChatbotIcon,
    label: <Trans id="Variables Support" />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: TagIcon,
    label: <Trans id="Organize with Tags" />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: StarFilledIcon,
    label: <Trans id="Quick Favorites" />,
    gradient: "from-amber-400 to-orange-500",
  },
];
