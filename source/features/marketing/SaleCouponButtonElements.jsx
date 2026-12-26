export function CouponButtonLabel({ concealed, ...props }) {
  return (
    <span
      className={concealed ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"}
      {...props}
    />
  );
}
