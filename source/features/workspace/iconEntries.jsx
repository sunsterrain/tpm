import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";

export const iconEntries = [
  {
    icon: function ({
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
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path d="M3.145,6.2l5.25-3.99c.358-.272,.853-.272,1.21,0l5.25,3.99c.249,.189,.395,.484,.395,.796v7.254c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2V6.996c0-.313,.146-.607,.395-.796Z" />
            <line x1="5.75" y1="13.25" x2="12.25" y2="13.25" />
          </g>
        </SvgIcon>
      );
    },
    name: "TypingMind for Teams",
    nameMsg: {
      id: "qKkQ0P" /* TypingMind for Teams */,
    },
    link: "https://custom.typingmind.com",
  },
  {
    icon: UserOutlineIcon,
    name: "TypingMind for Individuals",
    nameMsg: {
      id: "4N0C0J" /* TypingMind for Individuals */,
    },
    link: "/",
  },
];
