import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  getUserProfile,
  followUser,
  unfollowUser,
  getFollowedUsers,
  searchUsers, // <-- Import new controller
  getUserCreatedStyles, // <-- Import new controller
} from "../controllers/user.controller.js";

const router = Router();

// --- NEW ROUTES START ---
router.route("/").get(searchUsers); // GET /users?q=...
router.route("/:username/styles").get(getUserCreatedStyles);
// --- NEW ROUTES END ---

// Public route (must be after the more specific routes above)
router.route("/:username").get(getUserProfile);

// Protected routes
router.use(verifyJWT);
router.route("/:username/follow").post(followUser);
router.route("/:username/follow").delete(unfollowUser);
router.route("/following").get(getFollowedUsers); // Mapped via /me/following in index.js

export default router;
