import nodemailer from "nodemailer";
import { logger } from "../middlewares/logger.js";
// Avoid importing internal path 'nodemailer/lib/smtp-transport' which may not have
// type declarations. Use nodemailer's built-in TransportOptions type instead.

class SendEmail {
  private static get hostEmail() {
    const port = process.env.EMAIL_PORT
      ? Number(process.env.EMAIL_PORT)
      : undefined;

    const emailConfig = {
      port,
      host: process.env.EMAIL_HOST,
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    };

    if (
      !emailConfig.port ||
      !emailConfig.host ||
      !emailConfig.user ||
      !emailConfig.pass
    ) {
      throw new Error("Email configuration is not defined.");
    }

    return emailConfig;
  }

  static async sendEmails(email: string, subject: string, text: string) {
    const emailConfig = this.hostEmail;

    const transporter = nodemailer.createTransport({
      host: emailConfig.host,
      port: emailConfig.port,
      auth: {
        user: emailConfig.user,
        pass: emailConfig.pass,
      },
    } as nodemailer.TransportOptions);
    const mailOptions = {
      from: emailConfig.user,
      to: email,
      subject,
      text,
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      logger.info("Email sent: ", info.response);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      logger.error("Error sending email: ", error);
      Error("Email sending failed");
    }
  }
}

export default SendEmail;
