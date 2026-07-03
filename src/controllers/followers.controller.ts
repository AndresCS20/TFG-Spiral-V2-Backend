import { AppError } from "../utils/AppError";
import { Response, NextFunction } from "express";
import { insertFollowSvc, deleteFollowSvc, isFollowingUserSvc } from "@services/follows.services";
import { RequestExt } from "@interfaces/req-ext.interface";

const followUser = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ status: 'error', error: 'No autorizado' });
      }
      const followId = req.body.followId;
  
      // Verificar si los usuarios ya se están siguiendo
      const isFollowing: boolean = await isFollowingUserSvc(userId, followId);
  
      if (isFollowing) {
        return res.status(400).json({
          status: 'error',
          error: 'Ya sigues a este usuario',
        });
      }
  
      const responseItem = await insertFollowSvc(userId, followId);
      return res.status(201).json({
        status: 'success',
        body: responseItem,
      });
    } catch (e) {
      next(new AppError("ERROR_POST_USER", 500));
    }
  }

  const unFollowUser = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { followId } = req.body;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }

        const response = await deleteFollowSvc(userId, followId);

        if (!response) {
            return res.status(404).json({
                status: 'error',
                error: 'No se encontró el seguimiento para eliminar'
            });
        }

        return res.status(200).json({
            status: '200',
            message: 'Seguimiento eliminado con éxito',
            body: response
        });
    } catch (e) {
        next(new AppError("ERROR_DELETE_FOLLOW", 500));
    }
}

const isFollowing = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { followId } = req.body;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }

        const response = await isFollowingUserSvc(userId, followId);

        if (!response) {
            return res.status(200).json({
                status: 'success',
                result: false,
                message: 'No se encontró el seguimiento'
            });
        }

        return res.status(200).json({
            status: 'success',
            result: true,
            message: 'Seguimiento encontrado',
            body: response
        });
    } catch (e) {
        next(new AppError("ERROR_CHECK_FOLLOW", 500));
    }
}
  
export { followUser, unFollowUser, isFollowing };
