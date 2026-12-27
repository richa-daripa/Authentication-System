import jwt from 'jsonwebtoken';
import "dotenv/config";

const userAuth = async (req, res, next) => {
    try {
        const { token } = req.cookies;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated. Please log in.",
            });
        }

        //During verification, extract that ID and attach it to the request object
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decodedToken.id;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false, message: "Invalid or expired token",
        });
    }
}

export default userAuth;