import queryService from "./queryService";
import { UserBody } from "./queryService";
import { BadrequestError } from "../../errors/customErrors";
import { UserDocument } from "../../database/models/userModel";

class AuthService {
  authenticateUser(body: UserBody): Promise<string> {
    return queryService
      .createOrUpdate(body)
      .then((user: UserDocument) => {
        return <string>user._id;
      })
      .catch((error) => {
        throw new BadrequestError(error);
      });
  }
}

export default new AuthService();
