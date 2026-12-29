// Names the browser or the build provides that TypeScript's own library doesn't describe.

declare const process: { env: Record<string, string | undefined> };

interface Navigator {
  /** Old Internet Explorer and Edge name for maxTouchPoints. */
  msMaxTouchPoints?: number;
  userAgentData?: { mobile: boolean; platform: string };
}

interface Window {
  _orginalConsoleDebug?: typeof console.debug;
  __DEBUG_LOGS: any[];
  __DEBUG_WARN_SHOWN?: boolean;
  __DEBUG_COUNTER?: any;
  /** Cloudflare Turnstile; loaded by its own script. */
  turnstile?: any;
  /** Vercel Analytics; loaded by its own script. */
  va?: (event: string, properties?: any) => void;
  vam?: string;
  /** Set once the saved data was checked, so it happens once per visit. */
  __INTEGRITY_CHECKED_FOR_THIS_SESSION?: boolean;
  /** Set to stay on the app instead of being sent to the landing page. */
  __STOP_LANDING_PAGE?: boolean;
  __TYPINGMIND_PLUGIN_PARENT_ORIGIN__?: string;
  /** Present in Safari and apps that wrap it. */
  webkit?: any;
  /** Loaded from /lib/audio-recorder by the voice recorder. */
  WebAudioRecorder?: any;
  /** Starts a sync with the current settings; set while the app is open. */
  __SYNC_WITH_LATEST_VALUES: () => any;
  /** Set by old versions of Opera. */
  opera?: string;
  /** Call counts kept by assertNoInfiniteLoop. */
  _functionCallMonitor?: Record<string, { callHistory: number[]; totalCalls: number }>;
}

/** The props of a component, with the listed ones optional because a wrapper already gives them a value. */
type WithDefaults<Props, Name extends keyof Props> = Omit<Props, Name> & Partial<Pick<Props, Name>>;
