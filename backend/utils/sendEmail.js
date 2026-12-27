import transporter from "../config/mailer.js";
import "dotenv/config";

export const sendEmailVerification = async (customerEmail, verificationUrl) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: customerEmail,
      subject: "Eatzio: Complete your registration",
      html: `
        <h2>Email Verification</h2>
        <p>Welcome to Eatzio! Please confirm your email address to finish setting up your account.</p>
        <a 
        href="${verificationUrl}"
        style="
          display: inline-block;
          background-color: #007bff;
          color: white;
          padding: 12px 24px;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
        ">
        Verify Email
        </a>
      `,
    });
  } catch (error) {
    console.error("Email sending failed for email verification:", error);
    throw error;
  }
}

export const sendEmail = async (customerEmail) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: customerEmail,
      subject: "Eatzio: Account creation",
      text: "Welcome to Eatzio! Your account has been created successfully."
    });
  } catch (error) {
    console.error("Email sending failed for account creation:", error);
    throw error;
  }
};

export const sendOTPForPasswordReset = async ({ customerEmail, otp }) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.SENDER_EMAIL,
      to: customerEmail,
      subject: "Eatzio: OTP for Password Reset",
      html: `
        <h2>Password Reset</h2>
        <p>Your password reset OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP expires in 5 minutes.</p>
      `,
    });
  } catch (error) {
    console.error("Email sending failed for password reset:", error);
    throw error;
  }
}


