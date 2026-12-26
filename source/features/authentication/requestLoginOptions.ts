import { postPasskeyLogin } from "./postPasskeyLogin.ts";

let loginOptionsQueue: any = Promise.resolve();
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
