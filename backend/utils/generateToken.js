import crypto from "node:crypto";

//Generate random token for email verification

export const generateRandomToken = () => {
    const token = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    return { token, hashedToken };
};