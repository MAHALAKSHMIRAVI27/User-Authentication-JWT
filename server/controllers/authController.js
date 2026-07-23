import User from "../models/User.js";
import LoginHistory from "../models/LoginHistory.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";

// ==========================================
// REGISTER USER
// ==========================================

export const register = async (req, res) => {

  try {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {

      return res.status(400).json({
        message: "All fields are required"
      });

    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists"
      });

    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = crypto
      .randomBytes(32)
      .toString("hex");

    const user = await User.create({

      name,
      email,
      password: hashedPassword,
      avatar: "",
      isVerified: true, // change to false after email is configured
      verificationToken

    });

    // Uncomment after Gmail App Password is configured

    /*
    const verifyUrl =
      `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;

    const message = `
      <h2>Welcome ${user.name}</h2>
      <p>Please verify your email.</p>

      <a href="${verifyUrl}">
        Verify Email
      </a>
    `;

    await sendEmail(
      user.email,
      "Verify Your Email",
      message
    );
    */

    res.status(201).json({

      message: "Registration Successful",

      user: {

        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        isVerified: user.isVerified

      }

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};

// ==========================================
// LOGIN USER (SEND OTP)
// ==========================================

export const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    if (!user.isVerified) {

      return res.status(401).json({
        message: "Please verify your email first"
      });

    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      return res.status(401).json({
        message: "Invalid Password"
      });

    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    user.otp = otp;
    user.otpExpire = Date.now() + 5 * 60 * 1000;

    await user.save();

    /*
    Uncomment after Gmail is configured

    await sendEmail(
      user.email,
      "Login OTP",
      `<h2>Your OTP is ${otp}</h2>`
    );
    */

    res.status(200).json({

      message: "OTP Generated Successfully",

      email: user.email,

      // Remove after email starts working
      otp

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};

// ==========================================
// VERIFY OTP
// ==========================================

 export const verifyOTP = async (req, res) => {

  try {

    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (!user.otp) {
      return res.status(400).json({
        message: "OTP not found"
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    if (user.otpExpire < Date.now()) {
      return res.status(400).json({
        message: "OTP Expired"
      });
    }

    // Clear OTP
    user.otp = "";
    user.otpExpire = null;

    await user.save();

    // Save Login History
    await LoginHistory.create({
      userId: user._id,
      device: req.headers["user-agent"],
      ipAddress: req.ip,
      location: "Chennai, India",
      loginTime: new Date(),
      status: "Safe"
    });

    // Generate JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        isVerified: user.isVerified
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};


// ==========================================
// VERIFY EMAIL
// ==========================================

export const verifyEmail = async (req, res) => {

  try {

    const user = await User.findOne({

      verificationToken: req.params.token

    });

    if (!user) {

      return res.status(400).json({

        message: "Invalid Verification Link"

      });

    }

    user.isVerified = true;
    user.verificationToken = "";

    await user.save();

    res.status(200).json({

      message: "Email Verified Successfully"

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};

// ==========================================
// RESEND OTP
// ==========================================

export const resendOTP = async (req, res) => {

  try {

    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    user.otp = otp;
    user.otpExpire = Date.now() + 5 * 60 * 1000;

    await user.save();

    /*
    Uncomment after Gmail configuration

    await sendEmail(
      user.email,
      "Login OTP",
      `<h2>Your OTP is ${otp}</h2>`
    );
    */

    res.status(200).json({

      message: "OTP Sent Successfully",

      // Remove after Gmail is configured
      otp

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};


// ==========================================
// GET PROFILE
// ==========================================

export const getProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id)
      .select("-password");

    if (!user) {

      return res.status(404).json({

        message: "User not found"

      });

    }

    res.status(200).json(user);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};


// ==========================================
// UPDATE PROFILE
// ==========================================

export const updateProfile = async (req, res) => {

  try {

    const { name, email } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {

      return res.status(404).json({

        message: "User not found"

      });

    }

    if (email && email !== user.email) {

      const emailExists = await User.findOne({ email });

      if (emailExists) {

        return res.status(400).json({

          message: "Email already exists"

        });

      }

    }

    user.name = name || user.name;
    user.email = email || user.email;

    await user.save();

    res.status(200).json({

      message: "Profile Updated Successfully",

      user: {

        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        isVerified: user.isVerified

      }

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};


// ==========================================
// CHANGE PASSWORD
// ==========================================

export const changePassword = async (req, res) => {

  try {

    const {

      oldPassword,
      newPassword

    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {

      return res.status(404).json({

        message: "User not found"

      });

    }

    const isMatch = await bcrypt.compare(

      oldPassword,
      user.password

    );

    if (!isMatch) {

      return res.status(400).json({

        message: "Current Password is Incorrect"

      });

    }

    user.password = await bcrypt.hash(

      newPassword,
      10

    );

    await user.save();

    res.status(200).json({

      message: "Password Changed Successfully"

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};

// ==========================================
// FORGOT PASSWORD
// ==========================================

export const forgotPassword = async (req, res) => {

  try {

    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    const resetToken = crypto
      .randomBytes(32)
      .toString("hex");

    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordExpire =
      Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetUrl =
      `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    /*
    Uncomment after Gmail configuration

    await sendEmail(
      user.email,
      "Password Reset",
      `
      <h2>Password Reset</h2>

      <p>Click the link below</p>

      <a href="${resetUrl}">
        Reset Password
      </a>
      `
    );
    */

    res.status(200).json({

      message: "Password Reset Link Generated",

      // Remove this after Gmail works
      resetUrl

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};


// ==========================================
// RESET PASSWORD
// ==========================================

export const resetPassword = async (req, res) => {

  try {

    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({

      resetPasswordToken: hashedToken,

      resetPasswordExpire: {
        $gt: Date.now()
      }

    });

    if (!user) {

      return res.status(400).json({

        message: "Invalid or Expired Reset Link"

      });

    }

    user.password = await bcrypt.hash(

      req.body.password,

      10

    );

    user.resetPasswordToken = "";

    user.resetPasswordExpire = undefined;

    await user.save();

    res.status(200).json({

      message: "Password Reset Successfully"

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};


// ==========================================
// LOGIN HISTORY
// ==========================================

export const getLoginHistory = async (req, res) => {

  try {

    const history = await LoginHistory.find({

      userId: req.user.id

    }).sort({

      loginTime: -1

    });

    res.status(200).json(history);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};


// ==========================================
// UPLOAD PROFILE IMAGE
// ==========================================

export const uploadProfileImage = async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({

        message: "Please upload an image"

      });

    }

    const user = await User.findById(req.user.id);

    if (!user) {

      return res.status(404).json({

        message: "User not found"

      });

    }

    user.avatar = req.file.path;

    await user.save();

    res.status(200).json({

      message: "Profile Picture Uploaded Successfully",

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        avatar: user.avatar,

        isVerified: user.isVerified

      }

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error"

    });

  }

};
