import { postPasskeyLogin } from "./postPasskeyLogin.js";

let loginOptionsQueue = Promise.resolve();
export function requestLoginOptions() {
  const request = loginOptionsQueue.then(() =>
    postPasskeyLogin({
      path: "/options",
      body: {},
    }),
  );
  loginOptionsQueue = request.catch(() => null);
  return request;
}
