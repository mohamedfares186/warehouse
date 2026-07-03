import jwt from "jsonwebtoken";

class Tokens {
  private static get secret() {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JSON Web Token Secret is not defined.");
    }

    return jwtSecret;
  }

  private static generateToken(
    payload: string | object | Buffer<ArrayBufferLike>,
    options: jwt.SignOptions | undefined,
  ) {
    return jwt.sign(payload, this.secret, options);
  }

  static accessToken(payload: object, options: object) {
    return this.generateToken(payload, options);
  }

  static refreshToken(payload: object, options: object) {
    return this.generateToken(payload, options);
  }
}

export default Tokens;
