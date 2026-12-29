export const highlightMatches = (text: string, searchRegex: any) =>
  text.split(searchRegex).map((item, index) =>
    index % 2 == 1 ? (
      <span className="text-black bg-yellow-500" key={index}>
        {item}
      </span>
    ) : (
      item
    ),
  );
