import mongoose from "mongoose";

const loginHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    device: {
      type: String,
      required: true,
      trim: true,
    },

    ipAddress: {
      type: String,
      default: "Unknown",
    },

    location: {
      type: String,
      default: "Unknown",
      trim: true,
    },

    loginTime: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["Safe", "Suspicious"],
      default: "Safe",
    },
  },
  {
    timestamps: true,
  }
);

const LoginHistory = mongoose.model(
  "LoginHistory",
  loginHistorySchema
);

export default LoginHistory;