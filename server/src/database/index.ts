import config from "../config";
import { connect } from "mongoose";

const connectDb = () => {
  return connect(config.db_url!, {
    dbName: "chatdb",
  });
};

export default connectDb;
