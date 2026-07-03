import { Response, NextFunction } from "express";
import { addReactionToPublication, deleteReactionFromPublication } from "@services/reaction.services";
import { AppError } from "../utils/AppError";
import { Reaction, ReactionType, UserReaction } from "@interfaces/publication.interface";
import { RequestExt } from "@interfaces/req-ext.interface";

// Agregar una reacción a una publicación
const addReactionToPublicationController = async (req: RequestExt, res: Response, next: NextFunction) => {
  try {
    const { publicationId } = req.params;
    const { reactionType } = req.body;
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ status: 'error', error: 'No autorizado' });
    }

    if (!ReactionType.includes(reactionType)) {
      throw new Error('Invalid reaction type');
    }

    const reaction : UserReaction = {
      user: userId,
      date: new Date(),
    };

    const updatedPublication = await addReactionToPublication(publicationId, reactionType, reaction);
    return res.status(200).json({
      status: 'success',
      body: updatedPublication,
    }); 
  } catch (error) {
    next(new AppError("ERROR_ADD_REACTION", 500));
  }
};

// Eliminar una reacción de una publicación 
const deleteReactionFromPublicationController = async (req: RequestExt, res: Response, next: NextFunction) => {
  try {
    const { publicationId, reactionId } = req.params;
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ status: 'error', error: 'No autorizado' });
    }
    const updatedPublication = await deleteReactionFromPublication(publicationId, reactionId, userId);
    return res.status(200).json({
      status: 'success',
      body: updatedPublication,
    }); 
  } catch (error) {
    next(new AppError("ERROR_DELETE_REACTION", 500));
  }
};

export { addReactionToPublicationController, deleteReactionFromPublicationController };
