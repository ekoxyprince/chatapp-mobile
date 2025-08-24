import { SinchClient } from "@sinch/sdk-core";
import twilio from "twilio";
import config from "../config";
import { BadrequestError, AuthorizationError } from "../errors/customErrors";
const client = twilio(config.twilio_sid, config.twilio_token);

const sinchClient = new SinchClient({
  projectId: config.sinch_project_id,
  keyId: config.sinch_key_id,
  keySecret: config.sinch_key_secret,
});
interface SmsErrorObject {
  statusCode: number;
  data: string;
}

async function sendSmsSinch(to: string, sms: string) {
  try {
    const response = await sinchClient.sms.batches.send({
      sendSMSRequestBody: {
        to: [to],
        from: "447441421394",
        body: sms,
      },
    });
    return JSON.stringify(response);
  } catch (error) {
    const err = <SmsErrorObject>error;
    if (err.statusCode == 400) {
      throw new BadrequestError(err.data);
    } else if (err.statusCode == 403) {
      throw new AuthorizationError(err.data);
    } else {
      throw new Error(err.data);
    }
  }
}
async function sendSmsTwilio(to: string, sms: string) {
  try {
    const res = await client.messages.create({
      from: config.twilio_from,
      to: "+" + to,
      body: sms,
    });
  } catch (error) {}
}
const sendSms = async (to: string, sms: string) => {
  const res = await sendSmsTwilio(to, sms);
  return res;
};

export default sendSms;
