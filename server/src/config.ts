import dotenv from "dotenv";
dotenv.config();
const env = process.env;

export default {
  port: env.PORT,
  db_url: env.NODE_ENV == "development" ? env.LOCAL_DB : env.REMOTE_DB,
  sinch_key_id: env.SINCH_KEY_ID,
  sinch_key_secret: env.SINCH_KEY_SECRET,
  sinch_project_id: env.SINCH_PROJECT_ID,
  twilio_sid: env.TWILIO_SID,
  twilio_from: env.TWILIO_FROM,
  twilio_token: env.TWILIO_TOKEN,
  jwt_secret: env.JWT_SECRET,
};
