export const discountPercentage = ({
  price,
  originalPrice,
}: {
  price: number;
  originalPrice: number;
}) => Math.round((1 - price / originalPrice) * 100);
