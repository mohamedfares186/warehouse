import { logger } from "../middlewares/logger.js";
import type { IURLSearchParamOptions } from "../types/credentials/OAuth.js";

const googleRootUrl = process.env.GOOGLE_ROOT_URL;
const googlePublicRedirectUrl = process.env.GOOGLE_PUBLIC_REDIRECT_URL;
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (
  googleRootUrl === undefined ||
  googlePublicRedirectUrl === undefined ||
  googleClientId === undefined ||
  googleClientSecret === undefined
) {
  throw new Error("Google OAuth configuration is not defined");
}

class GoogleOAuthHandler {
  static getGoogleOAuthUrl() {
    const options: IURLSearchParamOptions = {
      redirect_uri: googleRootUrl,
      client_id: googleClientId,
      access_type: "offline",
      response_type: "code",
      prompt: "consent",
      scope: [
        "https://www.googleapis.com/auth/userinfo.profile",
        "https://www.googleapis.com/auth/userinfo.email",
      ].join(" "),
    };

    const queryString = new URLSearchParams(
      options as unknown as Record<string, string>,
    );

    return `${googleRootUrl}?${queryString.toString()}`;
  }

  static async getGoogleOAuthToken(code: string) {
    const url = "https://oauth2.googleapis.com/token";
    const values: Record<string, string> = {
      code,
      client_id: googleClientId!,
      client_secret: googleClientSecret!,
      redirect_uri: googlePublicRedirectUrl!,
      grant_type: "authorization_code",
    };

    const queryString = new URLSearchParams(values);

    try {
      const req = await fetch(`${url}?${queryString.toString()}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      return await req.json();
    } catch (error) {
      logger.error(`Error getting google oauth token / ${error}`);
    }
  }

  static async getGoogleUser(id_token: string, access_token: string) {
    try {
      const req = await fetch(
        `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${access_token}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${id_token}`,
          },
        },
      );

      return await req.json();
    } catch (error) {
      logger.error(`Error getting google user / ${error}`);
    }
  }
}

export default GoogleOAuthHandler;
