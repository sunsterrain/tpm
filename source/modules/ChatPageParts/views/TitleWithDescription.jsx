import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Box } from "../../components/ui/Box.jsx";
export const TitleWithDescription = ({ title, description, active }) => (
  <div>
    <Box
      tone="black"
      fullWidth
      weight="medium"
      truncate
      className={joinClassNames(active && "!text-white")}
    >
      {title}
    </Box>
    {description && (
      <Box
        tone="grayMuted"
        fullWidth
        textSize="xs"
        weight="normal"
        truncate
        className={joinClassNames(active && "!text-gray-300")}
      >
        {description}
      </Box>
    )}
  </div>
);
