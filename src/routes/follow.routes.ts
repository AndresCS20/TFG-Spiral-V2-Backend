import { followUser, isFollowing, unFollowUser } from "@controllers/followers.controller";
import { checkJwt } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { followSchema } from "../schemas/follow.schema";
import { Router } from "express";

const router = Router();

// All follow endpoints require authentication
router.use(checkJwt);

router
    .post('/isfollowing', validate(followSchema), isFollowing)
    .post('/', validate(followSchema), followUser)
    .delete("/", validate(followSchema), unFollowUser)


export { router };