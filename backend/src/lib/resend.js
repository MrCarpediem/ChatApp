import { Resend } from "resend";
import { ENV } from "./env.js";

let resendClient = null;

if (ENV.RESEND_API_KEY) {
  resendClient = new Resend(ENV.RESEND_API_KEY);
}

export { resendClient };

export const sender = {
  email: ENV.EMAIL_FROM || "noreply@example.com",
  name: ENV.EMAIL_FROM_NAME || "ChatApp",
};