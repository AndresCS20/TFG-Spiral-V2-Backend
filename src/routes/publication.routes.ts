import { addCommentToPublicationController, deleteCommentFromPublicationController } from "@controllers/comment.controller";
import { createPublicationController, deletePublicationController, getAllPublicationsController, getAllPublicationsPaginatedController, getFollowingPublicationsController, getFollowingPublicationsControllerPaginated, getNonFollowingPublicationsController, getOnePublicationController, getPublicationsOfUser, getUserCommunitiesPublications, updatePublicationController } from "@controllers/publication.controller";
import { addReactionToPublicationController, deleteReactionFromPublicationController } from "@controllers/reaction.controller";
import { checkJwt } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { createPublicationSchema, updatePublicationSchema } from "../schemas/publication.schema";
import PublicationModel from "@models/publication.model";
import { Router } from "express";

const router = Router();

// Public GET endpoints
router
    .get('/user/:username', getPublicationsOfUser)
    // .get('/:username/following', getFollowingPublicationsController)
    .get('/:username/following', getFollowingPublicationsControllerPaginated)
    .get('/:username/communities', getUserCommunitiesPublications) 
    .get('/:username/global', getNonFollowingPublicationsController)
    // .get('/:communityShortname?', getAllPublicationsController)
    .get('/:communityShortname?', getAllPublicationsPaginatedController)
    .get('/one/:publicationId', getOnePublicationController)

// Protected write endpoints
router.use(checkJwt);

router
    .post('/', validate(createPublicationSchema), createPublicationController)
    .patch('/:publicationId', validate(updatePublicationSchema), updatePublicationController)
    .delete("/:publicationId", deletePublicationController)

    // Endpoints para comentarios
    .post("/:publicationId/comments", addCommentToPublicationController)
    .delete("/:publicationId/comments/:commentId", deleteCommentFromPublicationController)
    
    // Endpoints para reacciones
    .post("/:publicationId/reactions", addReactionToPublicationController)
    .delete("/:publicationId/reactions/:reactionId", deleteReactionFromPublicationController)



export { router };