import User from "../models/User.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// ===============================
// Temporary OTP Storage
// ===============================
const otpStore = new Map();

// ===============================
// JWT
// ===============================
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// ===============================
// Lazy Load Transporter
// ===============================
let transporter = null;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });
  }
  return transporter;
};

// ===============================
// SEND OTP - FIXED
// ===============================
export const sendOTP = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const userExists = await User.findOne({
      $or: [{ email }, { mobile }],
    });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists.",
      });
    }

    // ✅ FORCE DELETE OLD OTP (Fixes 3 OTP issue)
    otpStore.delete(email);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore.set(email, {
      otp,
      name,
      email,
      mobile,
      password,
      expires: Date.now() + 5 * 60 * 1000,
    });

    const mailTransporter = getTransporter();

    await mailTransporter.sendMail({
      from: `"Laundora" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Laundora - Email Verification OTP",
      html: `
        <div style="font-family:Arial;padding:20px;background:#f8fafc;border-radius:12px;">
          <h2 style="color:#4f46e5;">Welcome to Laundora</h2>
          <p>Your verification OTP is</p>
          <h1 style="color:#0ea5e9;font-size:42px;letter-spacing:8px;">${otp}</h1>
          <p>This OTP is valid for <strong>5 minutes</strong>.</p>
          <hr/>
          <p style="color:#6b7280;font-size:12px;">If you didn't request this, please ignore.</p>
        </div>
      `,
    });

    res.status(200).json({
      success: true,
      message: "OTP sent successfully.",
    });
  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to send OTP",
    });
  }
};

// ===============================
// VERIFY OTP
// ===============================
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required.",
      });
    }

    const data = otpStore.get(email);

    if (!data) {
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new one.",
      });
    }

    if (Date.now() > data.expires) {
      otpStore.delete(email);
      return res.status(400).json({
        success: false,
        message: "OTP expired.",
      });
    }

    if (data.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP.",
      });
    }

    await User.create({
      name: data.name,
      email: data.email,
      mobile: data.mobile,
      password: data.password,
    });

    otpStore.delete(email);

    res.status(201).json({
      success: true,
      message: "Registration successful. Please login.",
    });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// REGISTER (Legacy)
// ===============================
export const registerUser = async (req, res) => {
  res.status(400).json({
    success: false,
    message: "Please verify your email before registration.",
  });
};

// ===============================
// LOGIN
// ===============================
export const loginUser = async (req, res) => {
  try {
    const { emailOrMobile, password } = req.body;

    if (!emailOrMobile || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const user = await User.findOne({
      $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }],
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      success: true,
      token: generateToken(user._id, user.role),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// PROFILE
// ===============================
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Profile Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};