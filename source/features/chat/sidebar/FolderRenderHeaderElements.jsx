import { Box } from "../../../shared/ui/Box.jsx";

export function FolderDropLineTop(props) {
  return (
    <Box
      position="absolute"
      clickThrough
      insetTo="top"
      className="inset-x-0 h-1/4"
      {...props}
    />
  );
}

export function FolderDropLineBottom(props) {
  return (
    <Box
      position="absolute"
      clickThrough
      insetTo="bottom"
      className="inset-x-0 h-1/4"
      {...props}
    />
  );
}

export function FolderDropLineInside(props) {
  return (
    <Box
      position="absolute"
      clickThrough
      insetTo="bottom"
      className="inset-x-0 h-3"
      {...props}
    />
  );
}
