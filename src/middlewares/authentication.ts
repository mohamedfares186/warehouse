import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

class Authenticate {
  private static get secret() {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error("JSON Web Token secret is not defined.");
    }

    return jwtSecret;
  }

  auth(req: Request, res: Response, next: NextFunction) {
    const token: string | string[] | undefined = req.headers["accessToken"];

    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = jwt.verify(token as string, Authenticate.secret) as JwtPayload | { userId: string };
    if (!decoded || typeof decoded === "string") return res.status(403).json({ error: "Forbidden" });

    req.user = decoded;

    return next;
  }
}

export default Authenticate;
