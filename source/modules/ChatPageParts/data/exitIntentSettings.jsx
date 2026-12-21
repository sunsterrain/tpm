export let exitIntentSettings = {
  cookie: {
    daysToExpire: 30,
    key: "exit-intent",
  },
  desktop: {
    triggerOnIdle: false,
    useBeforeUnload: false,
    triggerOnMouseLeave: true,
    delayInSecondsToTrigger: 10,
  },
  mobile: {
    triggerOnIdle: true,
    delayInSecondsToTrigger: 10,
  },
};
