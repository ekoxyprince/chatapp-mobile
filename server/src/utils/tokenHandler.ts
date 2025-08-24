import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

class TokenHandler {
  private secret: string = config.jwt_secret!;
  generateToken(id: string): string {
    return jwt.sign({ id }, this.secret);
  }
  verifyToken(token: string): string | null {
    try {
      const decoded: JwtPayload = <{ id: string }>(
        jwt.verify(token, this.secret)
      );
      return decoded.id;
    } catch (error) {
      return null;
    }
  }
}
export default new TokenHandler();
