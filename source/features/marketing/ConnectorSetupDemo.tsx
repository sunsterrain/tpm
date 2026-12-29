import type { ComponentProps } from "react";

import { WifiIcon } from "../../shared/icons/WifiIcon.tsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { Trans } from "@lingui/react";

export const ConnectorSetupDemo = () => (
  <div className="flex items-center justify-center relative cursor-default p-6 text-sm h-full">
    {[
      {
        name: "Figma MCP",
        logo: "/assets/landing-page/figma-logo.webp",
        position: {
          top: "8%",
          left: "5%",
        },
      },
      {
        name: "GitHub",
        logo: "/assets/landing-page/github-logo.webp",
        position: {
          top: "26%",
          right: "-35%",
        },
      },
      {
        name: "GitLab",
        logo: "/assets/landing-page/gitlab-logo.webp",
        position: {
          bottom: "20%",
          left: "-25%",
        },
      },
      {
        name: "Redis DBs",
        logo: "/assets/landing-page/redis-logo.webp",
        position: {
          bottom: "28%",
          right: "-43%",
        },
      },
      {
        name: "Make",
        logo: "/assets/landing-page/make-logo.webp",
        position: {
          top: "32%",
          left: "-40%",
        },
      },
      {
        name: "Apify",
        logo: "/assets/landing-page/apify-logo.webp",
        position: {
          bottom: "2%",
          right: "5%",
        },
      },
    ].map((item: any) => (
      <div
        className={`flex items-center gap-1.5 absolute z-10 max-w-[120px] ${item.position?.transform || ""}`}
        style={{
          top: item?.position?.top,
          left: item?.position?.left,
          right: item?.position?.right,
          bottom: item?.position?.bottom,
        }}
        key={item.name}
      >
        <span className="h-8 w-8 rounded-md overflow-hidden shrink-0 block">
          <SpriteImage
            src={item.logo}
            alt={item.name}
            className="block w-full h-full object-cover"
          />
        </span>
        <span className="flex items-start flex-col gap-0.5">
          <span className="text-start whitespace-nowrap text-xs font-medium text-slate-500 leading-tight">
            {item.name}
          </span>
        </span>
      </div>
    ))}
    <ConnectorDotTop />
    <ConnectorDotBottom />
    <ConnectorDotStart />
    <ConnectorSetupPill>
      <WifiIcon className="w-4 h-4" /> <Trans id="Setup connector" />
    </ConnectorSetupPill>
    <span
      className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shrink-0 rounded-full absolute aspect-square inset-0 w-[400px]"
      style={{
        background:
          "radial-gradient(circle, rgba(63, 238, 251, 0.2) 0%, rgba(252, 70, 107, 0.02) 40%, rgba(255, 255, 255, 1) 80%)",
      }}
    />
  </div>
);

function ConnectorDotTop(props: ComponentProps<"span">) {
  return (
    <span
      className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shrink-0 rounded-full absolute bg-transparent border-slate-200 aspect-square border-[1px] border-dashed w-[240px]"
      {...props}
    />
  );
}

function ConnectorDotBottom(props: ComponentProps<"span">) {
  return (
    <span
      className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shrink-0 rounded-full absolute bg-transparent aspect-square border-[1px] border-dashed border-slate-200/80 w-[350px]"
      {...props}
    />
  );
}

function ConnectorDotStart(props: ComponentProps<"span">) {
  return (
    <span
      className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shrink-0 rounded-full absolute bg-transparent aspect-square border-[1px] border-dashed border-slate-200/60 w-[450px]"
      {...props}
    />
  );
}

function ConnectorSetupPill(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center font-medium gap-2 px-3 py-2.5 relative text-white rounded-xl z-10 shadow-2xl bg-slate-900"
      {...props}
    />
  );
}
