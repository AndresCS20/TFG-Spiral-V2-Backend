import { connect } from "mongoose";
import { env } from "./env.config";

async function dbConnect(): Promise<void> {
  await connect(env.MONGODB_URI);
}

export default dbConnect;
