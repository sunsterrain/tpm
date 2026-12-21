let JoinClassNamesApi;
JoinClassNamesApi = {
  f: function (...e) {
    return e.filter(Boolean).join(" ");
  }
};
export { JoinClassNamesApi };
export const JoinClassNames = JoinClassNamesApi.f;
