import phoneModel, { PhoneDocument } from "../../database/models/phoneModel";

class QueryService {
  create(phone: string, otp: number): void {
    phoneModel.create({ phone, code: otp });
  }
  findAll(): Promise<PhoneDocument[]> {
    return phoneModel.find();
  }
  findByPhone(phone: string): Promise<PhoneDocument | null> {
    return phoneModel.findOne({ phone });
  }
  createOrUpdate(phone: string, otp: number): void {
    phoneModel.findOne({ phone }).then((exist) => {
      if (!exist) {
        return this.create(phone, otp);
      }
      exist["code"] = otp;
      exist.save();
    });
  }
  updateStatus(phone: string): void {
    phoneModel.updateOne({ phone }, { isVerified: true });
  }
  deleteByPhone(phone: string) {
    return phoneModel.deleteOne({ phone });
  }
}

export default new QueryService();
