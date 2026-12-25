import { LinkButton } from "../../components/ui/LinkButton.jsx";

export function CloudLoginCaptchaPopupButton(props) {
  return (
    <LinkButton
      weight="medium"
      fullWidth
      scale="sm"
      align="center"
      {...props}
    />
  );
}
