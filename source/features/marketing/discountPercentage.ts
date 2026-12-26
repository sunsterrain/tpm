export const discountPercentage = ({ price, originalPrice }: { price: any; originalPrice: any }) =>
  Math.round((1 - price / originalPrice) * 100);
