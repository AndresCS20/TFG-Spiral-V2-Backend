import { Response, NextFunction } from "express";
import { addCommentToPublication, deleteCommentFromPublication } from "@services/comment.services";
import { AppError } from "../utils/AppError";
import { RequestExt } from "@interfaces/req-ext.interface";

// Agregar un comentario a una publicación
const addCommentToPublicationController = async (req: RequestExt, res: Response, next: NextFunction) => {
  try {
    const { publicationId } = req.params;
    const { content } = req.body;
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ status: 'error', error: 'No autorizado' });
    }

    const comment = {
      user: userId,
      content: content,
      date: new Date(),
    };

    const updatedPublication = await addCommentToPublication(publicationId, comment);
    return res.status(200).json({
      status: 'success',
      body: updatedPublication,
    });
  } catch (error) {
    next(new AppError("ERROR_ADD_COMMENT", 500));
  }
};

// Eliminar un comentario de una publicación
const deleteCommentFromPublicationController = async (req: RequestExt, res: Response, next: NextFunction) => {
  try {
    const { publicationId, commentId } = req.params;
    const updatedPublication = await deleteCommentFromPublication(publicationId, commentId);
    return res.status(200).json({
      status: 'success',
      body: updatedPublication,
    });
  } catch (error) {
    next(new AppError("ERROR_DELETE_COMMENT", 500));
  }
};

export { addCommentToPublicationController, deleteCommentFromPublicationController };
