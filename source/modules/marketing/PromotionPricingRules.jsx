let CYBER_MONDAY_PHASE_ID = "cyber-monday",
  callback = ({ originalPrice, percentOff }) =>
    Math.round(originalPrice * (100 - percentOff)) / 100,
  callback2 = (value) => (value ? new Date(value).getTime() : null),
  handleStartsAtEndsAt = ({
    id: id,
    startsAt,
    endsAt,
    advertisedEndDate = null,
    premium,
    upgrade = {},
    phases = [],
  }) => ({
    id: id,
    advertisedEndDate,
    startsAt: callback2(startsAt),
    endsAt: callback2(endsAt),
    phases: phases.map((phase) => ({
      ...phase,
      startsAt: callback2(phase.startsAt),
      endsAt: callback2(phase.endsAt),
    })),
    premium: {
      ...premium,
      originalPrice: 198,
      price: callback({
        originalPrice: 198,
        percentOff: premium.percentOff,
      }),
    },
    upgrade: Object.fromEntries(
      Object.entries(upgrade).map(([value, value2]) => [
        value,
        {
          ...value2,
          price: callback(value2),
        },
      ]),
    ),
  }),
  mapped = [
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
  ].map(handleStartsAtEndsAt),
  handleStartsAtEndsAtResult = handleStartsAtEndsAt({
    id: "weekly",
    startsAt: null,
    endsAt: null,
    premium: {
      percentOff: 50,
      paddleDiscountCode: "PREMIUM50",
    },
  }),
  getActivePromotion = (value = Date.now()) => {
    let found = mapped.find((item) =>
      (({ startsAt, endsAt }, value2) =>
        startsAt <= value2 && value2 <= endsAt)(item, value),
    );
    if (!found)
      return {
        ...handleStartsAtEndsAtResult,
        phase: null,
      };
    let filtered = found.phases.filter((phase) => phase.startsAt <= value),
      filteredEntry = filtered[filtered.length - 1] || null;
    return {
      ...found,
      phase: filteredEntry,
    };
  },
  callback3 = (value) =>
    new Date(
      value.getFullYear(),
      value.getMonth(),
      value.getDate(),
      23,
      59,
      59,
      999,
    ).getTime(),
  getPromotionEnd = (value, value2 = Date.now()) => {
    if (!value.endsAt) return null;
    if (!value.advertisedEndDate) return value.endsAt;
    let value3 = ((text) => {
      let [value4, value5, value6] = text.split("-").map(Number);
      return callback3(new Date(value4, value5 - 1, value6));
    })(value.advertisedEndDate);
    return Math.min(
      value2 > value3 ? callback3(new Date(value2)) : value3,
      value.endsAt,
    );
  };
const formatPrice = (value) =>
  Number.isInteger(value) ? String(value) : value.toFixed(2);
const getNextPromotionChangeTime = (value = Date.now()) => {
  let activePromotion = getActivePromotion(value),
    items = mapped.flatMap((item) => [
      item.startsAt,
      item.endsAt + 1,
      ...item.phases.map((phase) => phase.startsAt),
    ]);
  activePromotion.endsAt &&
    items.push(getPromotionEnd(activePromotion, value) + 1);
  let filtered = items.filter((item) => item > value);
  return filtered.length ? Math.min(...filtered) : null;
};
const getPromotionUpgradePrice = ({ promotion, plan }) =>
  promotion.upgrade[plan] || null;
const getNextWeeklyPromotionDate = (value = Date.now()) => {
  let date = new Date(value),
    date2 = new Date(date.getFullYear(), date.getMonth(), date.getDate()),
    matches = date2.getDay() === 0,
    amount = (8 - date2.getDay()) % 7 || 7;
  date2.setDate(date2.getDate() + amount + +!!matches);
  return date2;
};
export {
  getActivePromotion,
  getPromotionEnd,
  getNextWeeklyPromotionDate,
  getPromotionUpgradePrice,
  formatPrice,
  getNextPromotionChangeTime,
  CYBER_MONDAY_PHASE_ID,
};
