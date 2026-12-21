import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { OpenBookIcon } from "../icons/OpenBookIcon.jsx";
import "../ChatPage.jsx";
import { ChipIcon } from "../providers/ModelAndProviderIcons.jsx";
export function createIndustryExamples() {
  return [
    {
      name: "E-Commerce",
      nameMsg: {
        id: "mjr_Wx",
      },
      link: "https://custom.typingmind.com/industries/ecommerce",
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
                d="M1.75,1.75l1.351,.338c.393,.098,.688,.424,.747,.825l1.153,7.838"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <path
                d="M15.25,13.25H4.5c-.69,0-1.25-.56-1.25-1.25h0c0-.69,.56-1.25,1.25-1.25H13.029c.43,0,.813-.275,.949-.684l1.333-4c.216-.648-.266-1.316-.949-1.316H4.118"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
              <circle
                cx="3.75"
                cy="15.75"
                fill="currentColor"
                r="1.25"
                stroke="none"
              />
              <circle
                cx="14.25"
                cy="15.75"
                fill="currentColor"
                r="1.25"
                stroke="none"
              />
            </g>
          </svg>
        );
      },
    },
    {
      name: "Education",
      nameMsg: {
        id: "aqxYLv",
      },
      link: "https://custom.typingmind.com/industries/education",
      icon: OpenBookIcon,
    },
    {
      name: "Finance & Insurance",
      nameMsg: {
        id: "ur01kU",
      },
      link: "https://custom.typingmind.com/industries/finance-insurance",
      icon: ShieldIcon,
    },
    {
      name: "Technology Development",
      nameMsg: {
        id: "Y1hz3I",
      },
      link: "https://custom.typingmind.com/industries/technology-development",
      icon: ChipIcon,
    },
  ];
}
