import { Router } from "express";
import authRouter from "./auth.routes.js";
import userRouter from "./user.routes.js";
import styleRouter from "./style.routes.js";
import creationRouter from "./creation.routes.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/styles", styleRouter);
router.use("/creations", creationRouter);

// A special route for /me/* endpoints
router.use("/me", userRouter); // e.g., /me/following
router.use("/me", styleRouter); // e.g., /me/saved-styles
router.use("/me", creationRouter); // e.g., /me/creations

export default router;
