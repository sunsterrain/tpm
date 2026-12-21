import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import "../ChatPage.jsx";
import { LightbulbIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { CoinsIcon } from "./CoinsIcon.jsx";
export function createTeamExamples() {
  return [
    {
      name: "Engineering",
      nameMsg: {
        id: "SUXBxp",
      },
      link: "https://custom.typingmind.com/use-cases/engineering",
      icon: CodeFileIcon,
    },
    {
      name: "Marketing",
      nameMsg: {
        id: "vo2a-a",
      },
      link: "https://custom.typingmind.com/use-cases/marketing",
      icon: LightbulbIcon,
    },
    {
      name: "Sales",
      nameMsg: {
        id: "mUv9U4",
      },
      link: "https://custom.typingmind.com/use-cases/sales",
      icon: CoinsIcon,
    },
    {
      name: "Operations",
      nameMsg: {
        id: "B1MDds",
      },
      link: "https://custom.typingmind.com/use-cases/operations",
      icon: function ({
        className = "",
        width = "18px",
        height = "18px",
        ...rest
      }) {
        return (
          <svg
            className={className}
            width={width}
            height={height}
            viewBox="0 0 18 18"
            xmlns="http://www.w3.org/2000/svg"
            {...rest}
          >
            <g fill="currentColor">
              <path
                d="M12.75,2.75h1.5c1.105,0,2,.895,2,2V13.25c0,1.105-.895,2-2,2H3.75c-1.105,0-2-.895-2-2V4.75c0-1.105,.895-2,2-2h1.5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M12.446,2.033l-7.196,6.217V2.75c0-.552,.448-1,1-1h5.5c.552,0,1,.448,1,1v5.5L5.553,2.033"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <line
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                x1="9"
                x2="9"
                y1="5.011"
                y2="15.25"
              />
              <line
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                x1="11.75"
                x2="13.75"
                y1="11.25"
                y2="11.25"
              />
            </g>
          </svg>
        );
      },
    },
    {
      name: "Legal & Compliance",
      nameMsg: {
        id: "psx3gk",
      },
      link: "https://custom.typingmind.com/use-cases/legal-compliance",
      icon: function ({
        className = "",
        width = "18px",
        height = "18px",
        ...rest
      }) {
        return (
          <svg
            className={className}
            width={width}
            height={height}
            viewBox="0 0 18 18"
            xmlns="http://www.w3.org/2000/svg"
            {...rest}
          >
            <g fill="currentColor">
              <path
                d="M6.33979 9.65521L4.02499 3.75L1.65709 9.6698C1.57799 9.8675 1.62659 10.1036 1.79139 10.2384C3.07709 11.2897 4.76489 11.3043 6.18599 10.2356C6.36179 10.1034 6.42009 9.86011 6.33979 9.65521Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M11.6602 9.65521L13.975 3.75L16.3429 9.6698C16.422 9.8675 16.3734 10.1036 16.2086 10.2384C14.9229 11.2897 13.2351 11.3043 11.814 10.2356C11.6382 10.1034 11.5799 9.86011 11.6602 9.65521Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M9 1.75V15.75"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M13.25 15.75H4.75"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M13.975 3.75H4.02499"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M9 13.25C9 14.6307 7.8807 15.75 6.5 15.75"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M9 13.25C9 14.6307 10.1193 15.75 11.5 15.75"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </g>
          </svg>
        );
      },
    },
  ];
}
