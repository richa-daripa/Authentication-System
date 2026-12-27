import bcrypt from "bcryptjs";
import "dotenv/config";
import crypto from 'node:crypto';
import User from "../models/userModel.js";
import { generateJWT } from "../utils/generateJwtToken.js";
import { sendEmail, sendEmailVerification, sendOTPForPasswordReset } from "../utils/sendEmail.js";
import { generateOTP, hashOTP } from "../utils/generateOtp.js";
import { generateRandomToken } from "../utils/generateToken.js";

export const registration = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                success: false, message: "All fields are required"
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false, message: "Password must be at least 8 characters",
            })
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                success: false, message: "Email already registered",
            })
        }

        //Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const { token, hashedToken } = generateRandomToken();

        //Create user
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            emailVerificationToken: hashedToken,
            emailVerificationTokenExpiry: new Date(Date.now() + 15 * 60 * 1000)
        })

        // Generate verification URL
        const verificationUrl = `${process.env.CLIENT_URL}/register/verify/expiry?token=${token}`;

        await newUser.save();

        await sendEmailVerification(normalizedEmail, verificationUrl);

        return res.status(201).json({
            success: true,
            message: "Registration successful. Please verify your email."
        });

    } catch (error) {
        console.error("User registration error:", error);
        return res.status(500).json({
            success: false, message: "Registration failed",
        })
    }
}

export const verifyEmail = async (req, res) => {
    try {
        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                success: false, message: "Verification token is required",
            });
        }

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            emailVerificationToken: hashedToken,
            emailVerificationTokenExpiry: { $gt: new Date() },
        });

        if (!user) {
            return res.status(400).json({
                success: false, message: "Invalid or expired verification link",
            });
        }

        user.isAccountVerified = true;
        user.emailVerificationToken = null;
        user.emailVerificationTokenExpiry = null;

        await user.save();

        return res.status(200).json({
            success: true, message: "Email verified successfully",
        });

    } catch (error) {
        console.error("Email verification error:", error);
        return res.status(500).json({
            success: false, message: "Email verification failed",
        });
    }
}

export const resendVerificationEmail = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,message: "Email is required",
            });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() });

        // prevents the response from directly revealing the account's status.
        if (!user || user.isAccountVerified===true) {
            return res.status(200).json({
                success: true,
                message: "If the account is eligible, a verification email will be sent.",
            });
        }

        const { token, hashedToken } = generateRandomToken();

        // Update verification token and expiry
        user.emailVerificationToken = hashedToken,
        user.emailVerificationTokenExpiry = new Date(Date.now() + 15 * 60 * 1000);

        await user.save();

        // Generate verification URL
        const verificationUrl = `${process.env.CLIENT_URL}/register/verify/expiry?token=${token}`;

        await sendEmailVerification(user.email, verificationUrl);

        return res.status(200).json({
            success: true,
            message: "If the account is eligible, a verification email will be sent.",
        });

    } catch (error) {
        console.error("Resend verification email error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process your request. Please try again later.",
        });
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false, message: "Email and password are required"
            })
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false, message: "Invalid email or password",
            });
        }

        if (user.isAccountVerified === false) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email before logging in."
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false, message: "Invalid email or password",
            });
        }

        //Generate token immediately
        const jwtToken = generateJWT(user._id);

        // Store JWT in HTTP-only cookie
        res.cookie('token', jwtToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'lax',
            maxAge: 30 * 60 * 1000,
        })

        await sendEmail(user.email);

        return res.status(200).json({
            success: true, message: "User logged in successfully"
        });


    } catch (error) {
        console.error("User login error:", error);
        return res.status(500).json({
            success: false, message: "Login failed",
        })
    }
}

export const logout = async (req, res) => {

    //This clears the browser's authentication cookie.
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? 'none' : 'lax',
    })
    return res.status(200).json({
        success: true, message: "Logged out successfully",
    });
}

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false, message: "Email is required",
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if (!user) {
            return res.status(404).json({
                success: false, message: "User not found"
            });
        }

        if (!user.isAccountVerified) {
            return res.status(403).json({
                success: false, message: "Please verify your email"
            });
        }

        const otp = generateOTP();
        user.resetPasswordOtp = hashOTP(otp);
        user.resetPasswordOtpExpiry = new Date(Date.now() + 5 * 60 * 1000);
        await user.save();

        await sendOTPForPasswordReset({ customerEmail: user.email, otp });

        return res.status(200).json({
            success: true,
            message: "To reset password, OTP sent to your registered mail"
        });

    } catch (error) {
        console.error("Forgot password error:", error);
        return res.status(500).json({
            success: false, message: "Unable to process your request",
        });
    }
}

export const resetPassword = async (req, res) => {

    try {
        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.status(400).json({
                success: false, message: "Email, OTP, new password are required",
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if (!user) {
            return res.status(404).json({
                success: false, message: "User not found"
            });
        }

        if (!/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                success: false, message: "Please enter a valid OTP",
            });
        }

        if (!user.resetPasswordOtpExpiry || user.resetPasswordOtpExpiry <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired. Please request a new OTP.",
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters",
            })
        }

        // Hash the received OTP
        const hashedOTP = hashOTP(otp);
        const storedHash = Buffer.from(user.resetPasswordOtp, "hex");
        const receivedHash = Buffer.from(hashedOTP, "hex");
        const isOTPValid = storedHash.length === receivedHash.length &&
            crypto.timingSafeEqual(storedHash, receivedHash);

        if (!isOTPValid) {
            return res.status(400).json({
                success: false, message: "Invalid OTP",
            });
        }

        // OTP verified successfully
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        user.password = hashedPassword;
        user.resetPasswordOtp = null;
        user.resetPasswordOtpExpiry = null;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset successful. Please log in again.",
        });

    } catch (error) {
        console.error("Reset password error:", error);
        return res.status(500).json({
            success: false, message: "Password reset failed",
        });
    }
}