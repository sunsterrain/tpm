import fs from "node:fs";
if (process.env.RECOVERY_STAGE !== fs.realpathSync("."))
  throw Error(
    "Flat extraction is stage-only. Run npm run recover -- --input ../src --output <new-directory>",
  );
