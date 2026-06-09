import { connect, set } from "mongoose";
import logger from "../services/logger";
import config from "./envConfig";

const connectDb = async () => {
  try {
    const connectionString = `mongodb+srv://${config.MONGODB_USERNAME}:${config.MONGODB_PASSWORD}@${config.MONGODB_HOST}`;

    const database = await connect(connectionString);
    logger.info("[MONGOOSE] Database connected successfully");
    if (process.env.DB_DEBUG === "true") {
      console.log(
        "Enabling mongoose debug mode. Disable it by not setting DB_DEBUG in your .env",
      );

      set("debug", true);
    }
    return database;
  } catch (error) {
    logger.error("Database connection failed with error: ", error);
    process.exit(1);
  }
};

export default connectDb;
