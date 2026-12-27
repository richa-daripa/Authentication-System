import jwt from 'jsonwebtoken';
import "dotenv/config";

export const generateJWT = (userId) => {
    // When a JWT is generated, include the user's MongoDB ID
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "30m" }
    );
}