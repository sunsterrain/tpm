import { Stack } from "./Stack.jsx";

// A red box for an error message.
// Every other prop goes to Stack, so spacing and size are props here too.
export function ErrorNotice(props) {
  return <Stack surface="errorNotice" {...props} />;
}
