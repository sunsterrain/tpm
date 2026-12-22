export const discountPercentage = ({ price, originalPrice }) =>
  Math.round((1 - price / originalPrice) * 100);
