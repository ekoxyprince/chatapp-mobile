import queryService from "./queryService";
import sendSms from "../../utils/sendSms";
import { BadrequestError } from "../../errors/customErrors";
interface PhoneBody {
  phone: string;
  otp: number;
}
class VerifyService {
  init = async (body: PhoneBody) => {
    const phone = await queryService.createOrUpdate(body.phone, body.otp);
    const sms = `Your one time verification code is ${body.otp}`;
    const response = await sendSms(body.phone.replace("+", ""), sms);
    return response;
  };
  verify = async (body: PhoneBody) => {
    const phone = await queryService.findByPhone(body.phone);
    if (!phone) {
      throw new BadrequestError("Invalid phone");
    }
    if (phone["code"] != body.otp) {
      throw new BadrequestError("Incorrect otp!");
    }
    phone["isVerified"] = true;
    await phone.save();
  };
  deletePhone = async (phone: string) => {
    try {
      await queryService.deleteByPhone(phone);
    } catch (error) {
      throw new Error("Error deleting phone number.");
    }
  };
}

export default new VerifyService();
