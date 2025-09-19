import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  getUserProfile,
  followUser,
  unfollowUser,
  getFollowedUsers,
} from "../controllers/user.controller.js";

const router = Router();

// Public route
router.route("/:username").get(getUserProfile);

// Protected routes
router.use(verifyJWT);
router.route("/:username/follow").post(followUser);
router.route("/:username/follow").delete(unfollowUser);
router.route("/following").get(getFollowedUsers); // Mapped via /me/following in index.js

export default router;
