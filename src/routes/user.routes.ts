import { deleteUser, getNonFollowingUsers, getUser, getUserFollowers, getUserFollows, getUsers, updateUser } from "@controllers/user.controller"
import { checkJwt } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { updateUserSchema } from "../schemas/user.schema";
import { Router } from "express";

const router = Router();

// Public GET endpoints
router
    .get('/', getUsers)
    .get('/:username', getUser)
    .get('/:username/followers', getUserFollowers)
    .get('/:username/following', getUserFollows)
    .get('/:username/global', getNonFollowingUsers)

// Protected write endpoints
router.use(checkJwt);

router
    // .post('/', createUser)
    .patch('/:username', validate(updateUserSchema), updateUser)
    .delete("/:username", deleteUser)


export { router };