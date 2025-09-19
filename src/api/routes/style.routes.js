import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import {
  getStyles,
  createNewStyle,
  publishStyle,
  saveStyle,
  unsaveStyle,
  getSavedStyles,
  likeStyle, // <-- Import new controller
  unlikeStyle, // <-- Import new controller
} from "../controllers/style.controller.js";

const router = Router();

router.route("/").get(getStyles); // Public route for explore

// Protected routes
router.use(verifyJWT);

router.route("/").post(upload.single("sourceImage"), createNewStyle);
router.route("/:styleId/publish").patch(publishStyle);
router.route("/:styleId/save").post(saveStyle);
router.route("/:styleId/save").delete(unsaveStyle);
router.route("/saved-styles").get(getSavedStyles);

// --- NEW ROUTES START ---
router.route("/:styleId/like").post(likeStyle);
router.route("/:styleId/like").delete(unlikeStyle);
// --- NEW ROUTES END ---

export default router;
