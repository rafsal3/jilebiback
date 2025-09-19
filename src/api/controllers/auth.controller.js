import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiError } from "../../utils/apiError.js";
import { ApiResponse } from "../../utils/apiResponse.js";
import { User } from "../models/user.model.js";

const generateTokenAndRespond = async (user, statusCode, res, message) => {
  const token = user.generateAccessToken();
  const loggedInUser = await User.findById(user._id).select("-password");

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  return res
    .status(statusCode)
    .cookie("accessToken", token, options)
    .json(new ApiResponse(statusCode, { user: loggedInUser, token }, message));
};

const registerUser = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;

  if ([email, password, name].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All fields are required");
  }

  // Simple username generation, can be improved
  const username = `@${name.toLowerCase().replace(/\s+/g, "")}${Math.floor(
    Math.random() * 1000
  )}`;

  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    throw new ApiError(409, "User with email or username already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    username,
  });

  return generateTokenAndRespond(
    user,
    201,
    res,
    "User registered successfully"
  );
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid user credentials");
  }

  return generateTokenAndRespond(user, 200, res, "User logged in successfully");
});

export { registerUser, loginUser };
