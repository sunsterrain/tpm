export const handleTextFilename = ({ text, filename, type }) =>
  new File(
    [
      new Blob([text], {
        type,
      }),
    ],
    filename,
    {
      type,
    },
  );
