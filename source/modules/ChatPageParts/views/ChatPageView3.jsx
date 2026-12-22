import { Stack } from "../../components/ui/Stack.jsx";
export let ChatPageView3 = () => (
  <Stack
    fullWidth
    fullHeight
    padding="6"
    mt="5"
    layout="row"
    align="center"
    justify="center"
  >
    <span className="w-[250px] aspect-[498/160]">
      <img
        loading="lazy"
        decoding="async"
        src="/assets/landing-page/prompt-caching.webp"
      />
    </span>
  </Stack>
);
