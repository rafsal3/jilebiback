import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiError } from "../../utils/apiError.js";
import { ApiResponse } from "../../utils/apiResponse.js";
import { User } from "../models/user.model.js";

// MOCK DATA and LOGIC
const getUserProfile = asyncHandler(async (req, res) => {
  const { username } = req.params;
  // In a real app, you would query the DB
  // const user = await User.findOne({ username });
  // if (!user) throw new ApiError(404, "User not found");
  const mockProfile = {
    name: `Creator ${username.slice(1)}`,
    username: username,
    avatar: `https://picsum.photos/seed/${username}/100/100`,
    stats: { styles: 12, favorites: 5200, remixes: 1100 },
  };
  res
    .status(200)
    .json(new ApiResponse(200, mockProfile, "Profile fetched successfully"));
});

const followUser = asyncHandler(async (req, res) => {
  // Logic to find user by req.params.username and update req.user.following
  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { success: true, isFollowing: true },
        "User followed"
      )
    );
});

const unfollowUser = asyncHandler(async (req, res) => {
  // Logic to find user by req.params.username and remove from req.user.following
  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { success: true, isFollowing: false },
        "User unfollowed"
      )
    );
});

const getFollowedUsers = asyncHandler(async (req, res) => {
  // Logic to get req.user.following and populate the user details
  const mockFollowing = [
    {
      name: "Creator 5",
      username: "@creator5",
      avatar: "https://picsum.photos/seed/followed0/100/100",
    },
    {
      name: "Creator 6",
      username: "@creator6",
      avatar: "https://picsum.photos/seed/followed1/100/100",
    },
  ];
  res
    .status(200)
    .json(new ApiResponse(200, mockFollowing, "Followed users fetched"));
});

export { getUserProfile, followUser, unfollowUser, getFollowedUsers };
