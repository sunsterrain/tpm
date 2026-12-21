export function ResponsiveCardGrid(props) {
  return (
    <div
      className="grid grid-cols-1 gap-4 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4"
      {...props}
    />
  );
}
