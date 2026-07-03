import { insertCommunitySvc, getCommunitiesSvc, getCommunitySvc, updateCommunitySvc, deleteCommunitySvc, removeUserFromCommunitySvc, addUserToCommunitySvc, checkUserIsOwnerSvc, getCommunityMembersSvc, checkUserIsMemberSvc } from "@services/community.services";
import { AppError } from "../utils/AppError";
import { Response, NextFunction } from "express";
import { RequestExt } from "@interfaces/req-ext.interface";


const getAllCommunities = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const communities = await getCommunitiesSvc();
        return res.status(200).json({
            status: 'success',
            body: communities,
          });
    } catch (e) {
        next(new AppError("ERROR_GET_COMMUNITIES", 500));
    }
}

const getOneCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { shortname } = req.params;
        const community = await getCommunitySvc(shortname);
        if (!community) {
            return res.status(404).json({
                status: 'error',
                error: 'Comunidad no encontrada',
              });
        }
        return res.status(200).json({
            status: 'success',
            body: community,
          });
    } catch (e) {
        next(new AppError("ERROR_GET_COMMUNITY", 500));
    }
}

const getCommunityMembers = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { shortname } = req.params;
        const community = await getCommunityMembersSvc(shortname);
        if (!community) {
            return res.status(404).json({
                status: 'error',
                error: 'Comunidad no encontrada',
              });
        }
        return res.status(200).json({
            status: 'success',
            body: community.members,
          });
    } catch (e) {
        next(new AppError("ERROR_GET_COMMUNITY_MEMBERS", 500));
    }
}

const createCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }
        const community = { ...req.body, owner: userId };
        console.log(community);
        const response = await insertCommunitySvc(community);
        return res.status(200).json({
            status: 'success',
            body: response,
          });
    } catch (e) {
        next(new AppError("ERROR_CREATE_COMMUNITY", 500));
    }
}

const isUserMemberOfCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { shortname } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }

        const response = await checkUserIsMemberSvc(shortname, userId);
        switch (response) {
            case null:
                return res.status(404).json({
                    status: 'error',
                    error: 'Comunidad no encontrada',
                  });            

            case false:
                return res.status(403).json({
                    status: 'error',
                    error: 'No eres miembro de la comunidad',
                  }); 
            default:
                return res.status(200).json({
                    status: 'success',
                    body: 'Eres miembro de la comunidad',
                  });
        }
    } catch (e) {
        next(new AppError("ERROR_MEMBER_COMMUNITY", 500));
    }
}

const isUserOwnerOfCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { shortname } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }

        const response = await checkUserIsOwnerSvc(shortname, userId);

        switch (response) {
            case null:
                return res.status(404).json({
                    status: 'error',
                    error: 'Comunidad no encontrada',
                  });
            case false:
                return res.status(403).json({
                    status: 'error',
                    error: 'No eres el dueño de la comunidad',
                  });
        
            default:
                return res.status(200).json({
                    status: 'success',
                    body: 'Eres el propietario de la comunidad',
                  });
        }
    } catch (e) {
        next(new AppError("ERROR_OWNER_COMMUNITY", 500));
    }
}

const joinCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {  
    try {
        const { shortname } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }
        const response = await addUserToCommunitySvc(shortname, userId);

        switch (response) {
            case null:
                return res.status(404).json({
                    status: 'error',
                    error: 'Comunidad no encontrada',
                  });
            case false:
                return res.status(404).json({
                    status: 'error',
                    error: 'Ya eres miembros de la comunidad',
                  });
            
            case "ERROR_INSERT_USER_COMMUNITY":
                return res.status(404).json({
                    status: 'error',
                    error: 'Error al insertar la comunidad en el usuario',
                  });        
            default:
                return res.status(200).json({
                    status: 'success',
                    body: response,
                  });
        }
    } catch (e) {
        next(new AppError("ERROR_JOIN_COMMUNITY", 500));
    }
}

const leaveCommunity = async (req: RequestExt, res: Response, next: NextFunction) => { 
    try {
        const { shortname } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ status: 'error', error: 'No autorizado' });
        }
        const response = await removeUserFromCommunitySvc(shortname, userId);

        switch (response) {
            case null:
                return res.status(404).json({
                    status: 'error',
                    error: 'Comunidad no encontrada',
                  }); 
            case false:
                return res.status(404).json({
                    status: 'error',
                    error: 'No eres miembro de la comunidad',
                  });    
            case "ERROR_REMOVE_USER_COMMUNITY":
                return res.status(404).json({
                    status: 'error',
                    error: 'Error al eliminar la comunidad del usuario',
                  }); 
            default:
                return res.status(200).json({
                    status: 'success',
                    body: response,
                  });
        }
    } catch (e) {
        next(new AppError("ERROR_LEAVE_COMMUNITY", 500));
    }
}

const updateCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { shortname } = req.params;
        const data = req.body;
        const response = await updateCommunitySvc(shortname, data);
        if(response.modifiedCount === 0){
            return res.status(404).json({
                status: 'error',
                message: 'Comunidad no encontrada',
              });
        }
        return res.status(200).json({
            status: 'success',
            body: response,
          });
    } catch (e) {
        next(new AppError("ERROR_UPDATE_COMMUNITY", 500));
    }
}

const deleteCommunity = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
        const { shortname } = req.params;
        const response = await deleteCommunitySvc(shortname);
        if(response.deletedCount === 0){
            return res.status(404).json({
                status: 'error',
                message: 'Comunidad no encontrada',
              });
        }
        return res.status(200).json({
            status: 'success',
            body: response,
          });
    } catch (e) {
        next(new AppError("ERROR_DELETE_COMMUNITY", 500));
    }
}


export {
    getAllCommunities,
    getOneCommunity,
    getCommunityMembers,
    createCommunity,
    isUserMemberOfCommunity,
    isUserOwnerOfCommunity,
    joinCommunity,
    leaveCommunity,
    updateCommunity,
    deleteCommunity
}
