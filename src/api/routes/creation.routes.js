import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import {
  getUserCreations,
  createNewRemix,
  getCreationStatus,
} from "../controllers/creation.controller.js";

const router = Router();

// All creation routes are protected
router.use(verifyJWT);

router.route("/creations").get(getUserCreations); // Mapped via /me/creations
router.route("/").post(upload.single("sourceImage"), createNewRemix);
router.route("/:creationId").get(getCreationStatus);

export default router;
