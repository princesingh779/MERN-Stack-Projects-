import mongoose from "mongoose";

const userInfo = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "others"],
      required: true,
    },
  },
  { timestamps: true }
);

const user = mongoose.model("user", userInfo);

export default user;
