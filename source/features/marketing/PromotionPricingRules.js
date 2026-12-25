export const CYBER_MONDAY_PHASE_ID = "cyber-monday";
const applyPercentOff = ({ originalPrice, percentOff }) =>
  Math.round(originalPrice * (100 - percentOff)) / 100;

const getTimestamp = (startsAt) =>
  startsAt ? new Date(startsAt).getTime() : null;

const handleStartsAtEndsAt = ({
  id,
  startsAt,
  endsAt,
  advertisedEndDate = null,
  premium,
  upgrade = {},
  phases = [],
}) => ({
  id,
  advertisedEndDate,
  startsAt: getTimestamp(startsAt),
  endsAt: getTimestamp(endsAt),
  phases: phases.map((phase) => ({
    ...phase,
    startsAt: getTimestamp(phase.startsAt),
    endsAt: getTimestamp(phase.endsAt),
  })),
  premium: {
    ...premium,
    originalPrice: 198,
    price: applyPercentOff({
      originalPrice: 198,
      percentOff: premium.percentOff,
    }),
  },
  upgrade: Object.fromEntries(
    Object.entries(upgrade).map(([key, upgradeEntry]) => [
      key,
      {
        ...upgradeEntry,
        price: applyPercentOff(upgradeEntry),
      },
    ]),
  ),
});

const promotions = [
  {
    id: "black-friday-2026",
    startsAt: "2026-11-18T00:00:00-08:00",
    endsAt: "2026-12-05T23:59:59-08:00",
    advertisedEndDate: "2026-11-30",
    premium: {
      percentOff: 60,
      paddleDiscountCode: "BLACKFRIDAY2026",
    },
    upgrade: {
      standard: {
        originalPrice: 60,
        percentOff: 33,
        paddleDiscountCode: "BLACKFRIDAYSTA2026",
      },
      extended: {
        originalPrice: 20,
        percentOff: 50,
        paddleDiscountCode: "BLACKFRIDAYEXT2026",
      },
    },
    phases: [
      {
        id: "black-friday",
        label: "Black Friday",
        startsAt: "2026-11-18T00:00:00-08:00",
        endsAt: "2026-11-29T23:59:59-08:00",
      },
      {
        id: CYBER_MONDAY_PHASE_ID,
        label: "Cyber Monday",
        startsAt: "2026-11-30T00:00:00-08:00",
        endsAt: "2026-12-05T23:59:59-08:00",
      },
    ],
  },
].map(handleStartsAtEndsAt);

const startsAtEndsAt = handleStartsAtEndsAt({
  id: "weekly",
  startsAt: null,
  endsAt: null,
  premium: {
    percentOff: 50,
    paddleDiscountCode: "PREMIUM50",
  },
});

function isPromotionRunning({ startsAt, endsAt }, timestamp) {
  return startsAt <= timestamp && timestamp <= endsAt;
}

export const getActivePromotion = (startsAt = Date.now()) => {
  const matchingPromotion = promotions.find((item) =>
    isPromotionRunning(item, startsAt),
  );
  if (!matchingPromotion)
    return {
      ...startsAtEndsAt,
      phase: null,
    };
  const matchingPhases = matchingPromotion.phases.filter(
    (phase) => phase.startsAt <= startsAt,
  );
  const filteredEntry = matchingPhases[matchingPhases.length - 1] || null;
  return {
    ...matchingPromotion,
    phase: filteredEntry,
  };
};

const getTimestamp2 = (date) =>
  new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    23,
    59,
    59,
    999,
  ).getTime();

function getPromotionStart(text) {
  const [year, month, dayOfMonth] = text.split("-").map(Number);
  return getTimestamp2(new Date(year, month - 1, dayOfMonth));
}

export const getPromotionEnd = (activePromotion, startsAt = Date.now()) => {
  if (!activePromotion.endsAt) return null;
  if (!activePromotion.advertisedEndDate) return activePromotion.endsAt;
  const promotionStart = getPromotionStart(activePromotion.advertisedEndDate);
  return Math.min(
    startsAt > promotionStart
      ? getTimestamp2(new Date(startsAt))
      : promotionStart,
    activePromotion.endsAt,
  );
};

export const formatPrice = (price) =>
  Number.isInteger(price) ? String(price) : price.toFixed(2);

export const getNextPromotionChangeTime = (startsAt = Date.now()) => {
  const activePromotion = getActivePromotion(startsAt);
  const items = promotions.flatMap((item) => [
    item.startsAt,
    item.endsAt + 1,
    ...item.phases.map((phase) => phase.startsAt),
  ]);
  if (activePromotion.endsAt) {
    items.push(getPromotionEnd(activePromotion, startsAt) + 1);
  }
  const filtered = items.filter((item) => item > startsAt);
  return filtered.length ? Math.min(...filtered) : null;
};

export const getPromotionUpgradePrice = ({ promotion, plan }) =>
  promotion.upgrade[plan] || null;

export const getNextWeeklyPromotionDate = (fromTimestamp = Date.now()) => {
  const date = new Date(fromTimestamp);
  const startOfDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  const startsOnSunday = startOfDay.getDay() === 0;
  const amount = (8 - startOfDay.getDay()) % 7 || 7;
  startOfDay.setDate(startOfDay.getDate() + amount + +!!startsOnSunday);
  return startOfDay;
};
