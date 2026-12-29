import type { DateValue } from "../../shared/types";
export const CYBER_MONDAY_PHASE_ID = "cyber-monday";
const applyPercentOff = ({ originalPrice, percentOff }: any) =>
  Math.round(originalPrice * (100 - percentOff)) / 100;

const getTimestamp = (date: DateValue | null | undefined) =>
  date ? new Date(date).getTime() : null;

const preparePromotion = ({
  id,
  startsAt,
  endsAt,
  advertisedEndDate = null,
  premium,
  upgrade = {},
  phases = [],
}: {
  id: string;
  startsAt: DateValue | null;
  endsAt: DateValue | null;
  advertisedEndDate?: any;
  premium: { percentOff: number; paddleDiscountCode: string };
  upgrade?: Record<string, any> | ArrayLike<any>;
  phases?: any[];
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
    Object.entries<any>(upgrade).map(([key, upgradeEntry]) => [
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
].map(preparePromotion);

const weeklyPromotion = preparePromotion({
  id: "weekly",
  startsAt: null,
  endsAt: null,
  premium: {
    percentOff: 50,
    paddleDiscountCode: "PREMIUM50",
  },
});

function isPromotionRunning(
  { startsAt, endsAt }: { startsAt: number | null; endsAt: number | null },
  timestamp: number,
) {
  return startsAt! <= timestamp && timestamp <= endsAt!;
}

export const getActivePromotion = (now = Date.now()) => {
  const runningPromotion = promotions.find((item) => isPromotionRunning(item, now));
  if (!runningPromotion)
    return {
      ...weeklyPromotion,
      phase: null,
    };
  const startedPhases = runningPromotion.phases.filter((phase) => phase.startsAt <= now);
  const currentPhase = startedPhases[startedPhases.length - 1] || null;
  return {
    ...runningPromotion,
    phase: currentPhase,
  };
};

const getEndOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999).getTime();

function getEndOfAdvertisedDay(advertisedEndDate: any) {
  const [year, month, dayOfMonth] = advertisedEndDate.split("-").map(Number);
  return getEndOfDay(new Date(year, month - 1, dayOfMonth));
}

export const getPromotionEnd = (
  activePromotion: ReturnType<typeof getActivePromotion> | { endsAt: any; advertisedEndDate: any },
  now = Date.now(),
) => {
  if (!activePromotion.endsAt) return null;
  if (!activePromotion.advertisedEndDate) return activePromotion.endsAt;
  const advertisedEnd = getEndOfAdvertisedDay(activePromotion.advertisedEndDate);
  return Math.min(
    now > advertisedEnd ? getEndOfDay(new Date(now)) : advertisedEnd,
    activePromotion.endsAt,
  );
};

export const formatPrice = (price: any) =>
  Number.isInteger(price) ? String(price) : price.toFixed(2);

export const getNextPromotionChangeTime = (now = Date.now()) => {
  const activePromotion = getActivePromotion(now);
  const changeTimes = promotions.flatMap((item) => [
    item.startsAt,
    item.endsAt! + 1,
    ...item.phases.map((phase) => phase.startsAt),
  ]);
  if (activePromotion.endsAt) {
    changeTimes.push(getPromotionEnd(activePromotion, now) + 1);
  }
  const upcomingChangeTimes = changeTimes.filter((changeTime) => changeTime > now);
  return upcomingChangeTimes.length ? Math.min(...upcomingChangeTimes) : null;
};

export const getPromotionUpgradePrice = ({
  promotion,
  plan,
}: {
  promotion: ReturnType<typeof getActivePromotion>;
  plan: any;
}) => promotion.upgrade[plan] || null;

export const getNextWeeklyPromotionDate = (fromTimestamp = Date.now()) => {
  const date = new Date(fromTimestamp);
  const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const isSunday = startOfDay.getDay() === 0;
  const daysUntilMonday = (8 - startOfDay.getDay()) % 7 || 7;
  startOfDay.setDate(startOfDay.getDate() + daysUntilMonday + (isSunday ? 1 : 0));
  return startOfDay;
};
