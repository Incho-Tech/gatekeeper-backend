import * as dotenv from "dotenv";
import path from "path";
import { EAPP_ENV } from "../types/types";

import logger  from "../services/logger";
dotenv.config({ path: path.join(__dirname, "../../.env") });

const TAG = "CONFIG";

const mandatoryEnvironmentConstants = [
  "APP_ENV",
  "PORT",
  "MONGODB_USERNAME",
  "MONGODB_PASSWORD",
  "MONGODB_HOST"
];

const missingEnvironmentVariables = mandatoryEnvironmentConstants.filter(
  (constant) => !process.env[constant],
);

if (missingEnvironmentVariables.length > 0) {
  const constantsString = JSON.stringify(missingEnvironmentVariables);

  logger.info(
    `[${TAG}] Environment variable(s) ${constantsString.substring(
      1,
      constantsString.length - 1,
    )} required. If running on local server, create a .env file in the root folder and define them in that file like: 
      
  PORT=3000
  APP_ENV=development_or_production
  MONGODB_DATABASE_HOST=cluster_path/database_name
  ...
  `,
  );

  process.exit(1);
}

const config = {
  APP_ENV: process.env.APP_ENV || EAPP_ENV.DEVELOPMENT,
  PORT: parseInt(process.env.PORT || "0", 10) || 4000,
  MONGODB_USERNAME: process.env.MONGODB_USERNAME || "",
  MONGODB_PASSWORD: process.env.MONGODB_PASSWORD || "",
  MONGODB_HOST: process.env.MONGODB_HOST || "0.0.0.0",
};
logger.warn(
  `[${TAG}] Running in ${config.APP_ENV === EAPP_ENV.DEVELOPMENT ? "LOCAL" : "PRODUCTION"} environment`,
);
 
export default config;