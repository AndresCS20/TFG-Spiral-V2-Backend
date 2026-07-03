import { Router } from "express";
import { router as authRouter } from "./auth.routes";
import { router as userRouter } from "./user.routes";
import { router as communityRouter } from "./community.routes";
import { router as publicationRouter } from "./publication.routes";
import { router as followRouter } from "./follow.routes";

const router = Router();

router.use("/auth", authRouter);
router.use("/user", userRouter);
router.use("/community", communityRouter);
router.use("/publication", publicationRouter);
router.use("/follow", followRouter);

export { router };
