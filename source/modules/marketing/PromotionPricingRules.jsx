let CYBER_MONDAY_PHASE_ID = "cyber-monday",
  i = ({ originalPrice, percentOff }) =>
    Math.round(originalPrice * (100 - percentOff)) / 100,
  n = (e) => (e ? new Date(e).getTime() : null),
  handleStartsAtEndsAt = ({
    id: e,
    startsAt,
    endsAt,
    advertisedEndDate = null,
    premium,
    upgrade = {},
    phases = [],
  }) => ({
    id: e,
    advertisedEndDate,
    startsAt: n(startsAt),
    endsAt: n(endsAt),
    phases: phases.map((e) => ({
      ...e,
      startsAt: n(e.startsAt),
      endsAt: n(e.endsAt),
    })),
    premium: {
      ...premium,
      originalPrice: 198,
      price: i({
        originalPrice: 198,
        percentOff: premium.percentOff,
      }),
    },
    upgrade: Object.fromEntries(
      Object.entries(upgrade).map(([e, t]) => [
        e,
        {
          ...t,
          price: i(t),
        },
      ]),
    ),
  }),
  r = [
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
  a = handleStartsAtEndsAt({
    id: "weekly",
    startsAt: null,
    endsAt: null,
    premium: {
      percentOff: 50,
      paddleDiscountCode: "PREMIUM50",
    },
  }),
  getActivePromotion = (e = Date.now()) => {
    let t = r.find((t) =>
      (({ startsAt, endsAt }, i) => startsAt <= i && i <= endsAt)(t, e),
    );
    if (!t)
      return {
        ...a,
        phase: null,
      };
    let i = t.phases.filter((t) => t.startsAt <= e),
      n = i[i.length - 1] || null;
    return {
      ...t,
      phase: n,
    };
  },
  o = (e) =>
    new Date(
      e.getFullYear(),
      e.getMonth(),
      e.getDate(),
      23,
      59,
      59,
      999,
    ).getTime(),
  getPromotionEnd = (e, t = Date.now()) => {
    if (!e.endsAt) return null;
    if (!e.advertisedEndDate) return e.endsAt;
    let i = ((e) => {
      let [t, i, n] = e.split("-").map(Number);
      return o(new Date(t, i - 1, n));
    })(e.advertisedEndDate);
    return Math.min(t > i ? o(new Date(t)) : i, e.endsAt);
  };
const formatPrice = (e) => (Number.isInteger(e) ? String(e) : e.toFixed(2));
const getNextPromotionChangeTime = (e = Date.now()) => {
  let t = getActivePromotion(e),
    i = r.flatMap((e) => [
      e.startsAt,
      e.endsAt + 1,
      ...e.phases.map((e) => e.startsAt),
    ]);
  t.endsAt && i.push(getPromotionEnd(t, e) + 1);
  let n = i.filter((t) => t > e);
  return n.length ? Math.min(...n) : null;
};
const getPromotionUpgradePrice = ({ promotion, plan }) =>
  promotion.upgrade[plan] || null;
const getNextWeeklyPromotionDate = (e = Date.now()) => {
  let date = new Date(e),
    date2 = new Date(date.getFullYear(), date.getMonth(), date.getDate()),
    n = 0 === date2.getDay(),
    s = (8 - date2.getDay()) % 7 || 7;
  date2.setDate(date2.getDate() + s + +!!n);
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
