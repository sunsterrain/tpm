import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
export function createLicensePlans() {
  return [
    {
      id: "standard",
      name: "Standard",
      subtitle: {
        id: "Bl5yTT",
      },
      featuresHeading: {
        id: "qbgW-C",
      },
      icon: (0, ReactJsxRuntime.jsx)(
        function ({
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
                <polygon
                  fill="none"
                  points="9 2.25 10.912 7.087 15.75 9 10.912 10.913 9 15.75 7.087 10.913 2.25 9 7.087 7.087 9 2.25"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </g>
            </svg>
          );
        },
        {
          className: "w-6 h-6 shrink-0 text-purple-500 dark:text-purple-400",
        },
      ),
      price: 39,
      paddlePriceID:
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_STANDARD_PRICE_ID,
      features: [
        {
          name: {
            id: "xpoKGG",
          },
        },
        {
          name: {
            id: "fOApHh",
          },
        },
        {
          name: {
            id: "jkutLw",
          },
          tooltip: {
            id: "7Yr0Od",
          },
        },
        {
          name: {
            id: "Mj9U2E",
          },
          tooltip: {
            id: "Y0XYbn",
          },
        },
        {
          name: {
            id: "gPuz_0",
          },
          tooltip: {
            id: "JCdj88",
          },
        },
      ],
    },
    {
      id: "extended",
      name: "Extended",
      subtitle: {
        id: "aMpa5e",
      },
      featuresHeading: {
        id: "rlIAuV",
      },
      icon: (0, ReactJsxRuntime.jsx)(
        function ({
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
                <polygon
                  fill="none"
                  points="8.375 4.995 10.113 8.517 14 9.082 11.187 11.823 11.851 15.694 8.375 13.866 4.899 15.694 5.563 11.823 2.75 9.082 6.637 8.517 8.375 4.995"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <path
                  d="m15.25,15c.414,0,.75-.34.75-.75s-.336-.75-.75-.75-.75.34-.75.75.336.75.75.75Z"
                  fill="currentColor"
                  strokeWidth="0"
                />
                <path
                  d="m5.494,3.4915l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316.947-.946.315c-.153.051-.257.194-.257.356s.104.305.257.356l.946.315.316.947c.051.153.194.256.355.256s.305-.104.355-.256l.316-.947.946-.315c.153-.051.257-.194.257-.356s-.103-.305-.256-.356Z"
                  fill="currentColor"
                  strokeWidth="0"
                />
                <path
                  d="m15.657,3.0044l-1.263-.4241-.421-1.2722c-.137-.411-.812-.411-.949,0l-.421,1.2722-1.263.4241c-.204.0685-.342.2609-.342.4774s.138.4089.342.4774l1.263.4241.421,1.2722c.068.2055.26.3445.475.3445s.406-.139.475-.3445l.421-1.2722,1.263-.4241c.204-.0685.342-.2609.342-.4774s-.139-.4089-.343-.4774Z"
                  fill="currentColor"
                  strokeWidth="0"
                />
              </g>
            </svg>
          );
        },
        {
          className: "w-6 h-6 shrink-0 text-yellow-500 dark:text-yellow-400",
        },
      ),
      price: 79,
      paddlePriceID:
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_EXTENDED_PRICE_ID,
      features: [
        {
          name: {
            id: "AD2cb3",
          },
          tooltip: {
            id: "VuFDmS",
          },
        },
        {
          name: {
            id: "pFfOU8",
          },
          tooltip: {
            id: "sDyIIU",
          },
        },
        {
          name: {
            id: "H2gY7X",
          },
          tooltip: {
            id: "n1FV9W",
          },
        },
        {
          name: {
            id: "TTBVi5",
          },
          tooltip: {
            id: "stJ7GC",
          },
        },
        {
          name: {
            id: "4-jlrW",
          },
          tooltip: {
            id: "j_w_y_",
          },
        },
      ],
    },
    {
      id: "premium",
      name: "Premium",
      featuresHeading: {
        id: "Uawwp7",
      },
      icon: (0, ReactJsxRuntime.jsx)(
        function ({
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
                  d="M15.9985 6.74999C16.011 6.97549 15.946 7.20049 15.801 7.39299L9.80801 15.349C9.40501 15.884 8.59401 15.884 8.19201 15.349L2.19901 7.39299C1.90901 7.00799 1.93901 6.47499 2.26901 6.12299L4.67301 3.56699C4.86401 3.36399 5.131 3.24899 5.411 3.24899H10.12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <path
                  d="M2.05298 6.75H15.9985"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <path
                  d="M7.88 3.25L6.05701 6.75L8.765 15.723"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <path
                  d="M10.12 3.25L11.943 6.75L9.23499 15.723"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <path
                  d="M1.75 3C2.164 3 2.5 2.6642 2.5 2.25C2.5 1.8358 2.164 1.5 1.75 1.5C1.336 1.5 1 1.8358 1 2.25C1 2.6642 1.336 3 1.75 3Z"
                  fill="currentColor"
                  stroke="none"
                />
                <path
                  d="M16.0096 2.32031L15 1.98171L14.6628 0.963808C14.5539 0.634908 14.0128 0.634908 13.9039 0.963808L13.5667 1.98171L12.5571 2.32031C12.3938 2.37511 12.2828 2.52881 12.2828 2.70291C12.2828 2.87701 12.3938 3.03071 12.5571 3.08551L13.5667 3.42411L13.9039 4.44201C13.9584 4.60651 14.111 4.71721 14.2828 4.71721C14.4546 4.71721 14.6083 4.60541 14.6617 4.44201L14.9989 3.42411L16.0085 3.08551C16.1718 3.03071 16.2828 2.87701 16.2828 2.70291C16.2828 2.52881 16.1718 2.37511 16.0085 2.32031H16.0096Z"
                  fill="currentColor"
                  stroke="none"
                />
              </g>
            </svg>
          );
        },
        {
          className: "w-6 h-6 shrink-0 text-sky-500 dark:text-sky-400",
        },
      ),
      paddlePriceID:
        SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_PREMIUM_PRICE_ID,
      features: [
        {
          name: {
            id: "G18e0q",
          },
          shortName: {
            id: "tYRwZN",
          },
          tooltip: {
            id: "m1uVvQ",
          },
          logos: [
            {
              sprite: "openai-gpt",
              alt: "OpenAI",
            },
            {
              sprite: "claude",
              alt: "Claude",
            },
            {
              sprite: "gemini",
              alt: "Gemini",
            },
            {
              sprite: "meta",
              alt: "Meta",
            },
            {
              sprite: "xai",
              alt: "xAI",
            },
            {
              sprite: "mistral",
              alt: "Mistral",
            },
            {
              sprite: "deepseek",
              alt: "DeepSeek",
            },
            {
              sprite: "kimi",
              alt: "Kimi",
            },
          ],
        },
        {
          name: {
            id: "kgOS87",
          },
          tooltip: {
            id: "aPBpF6",
          },
        },
        {
          name: {
            id: "JXABrV",
          },
          tooltip: {
            id: "sjq32Z",
          },
        },
        {
          name: {
            id: "h9yjLC",
          },
          shortName: {
            id: "WMrPrH",
          },
          tooltip: {
            id: "azSvm-",
          },
        },
        {
          name: {
            id: "bwps6N",
          },
          tooltip: {
            id: "FrVDaq",
          },
        },
      ],
      isPopular: true,
    },
  ];
}
