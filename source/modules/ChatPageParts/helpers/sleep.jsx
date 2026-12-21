export let sleep = (value) =>
  new Promise((resolve) => setTimeout(resolve, value));
