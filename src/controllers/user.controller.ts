import { Request, Response, NextFunction } from "express";
import { RequestExt } from "@interfaces/req-ext.interface";
import { AppError } from "../utils/AppError";
import { createUserSvc, getOneUserSvc, getAllUsersSvc, updateUserSvc, deleteUserSvc, getFollowersOfUserSvc, getFollowingOfUserSvc, getNonFollowingUsersSvc } from '@services/user.services';

const getNonFollowingUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username } = req.params;
    const nonFollowingUsers = await getNonFollowingUsersSvc(username);
    return res.status(200).json({
      status: 'success',
      body: nonFollowingUsers,
    }); 
  } catch (e) {
    next(new AppError("ERROR_GET_NON_FOLLOWING_USERS", 500));
  }
}

const getUser = async ({ params }: Request, res: Response, next: NextFunction) => {
    try {
      const { username } = params;
      const response = await getOneUserSvc(username);
      const data = response ? response : "NOT_FOUND";
      return res.status(200).json({
        status: 'success',
        body: data,
      }); 
    } catch (e) {
      next(new AppError("ERROR_GET_USER", 500));
    }
  };
  
  const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = await getAllUsersSvc();
      return res.status(200).json({
        status: 'success',
        body: response,
      }); 
    } catch (e) {
      next(new AppError("ERROR_GET_ITEMS", 500));
    }
  };
  
  const updateUser = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
      const { username } = req.params;
      const authenticatedUser = req.user?.id;
      if (!authenticatedUser || authenticatedUser !== username) {
        return res.status(403).json({ status: 'error', error: 'No puedes modificar otro perfil' });
      }
      const response = await updateUserSvc(username, req.body);
      return res.status(200).json({
        status: 'success',
        body: response,
      }); 
    } catch (e) {
      next(new AppError("ERROR_UPDATE_USER", 500));
    }
  };
  
  const createUser = async ({ body }: Request, res: Response, next: NextFunction) => {
    try {
      const responseItem = await createUserSvc(body);
      return res.status(201).json({
        status: 'success',
        body: responseItem,
      }); 
    } catch (e) {
      next(new AppError("ERROR_POST_USER", 500));
    }
  };
  
  const deleteUser = async (req: RequestExt, res: Response, next: NextFunction) => {
    try {
      const { username } = req.params;
      const authenticatedUser = req.user?.id;
      if (!authenticatedUser || authenticatedUser !== username) {
        return res.status(403).json({ status: 'error', error: 'No puedes eliminar otro perfil' });
      }
      const response = await deleteUserSvc(username);
      return res.status(200).json({
        status: 'success',
        body: response,
      }); 
    } catch (e) {
      next(new AppError("ERROR_DELETE_USER", 500));
    }
  };

  const getUserFollowers = async ({ params }: Request, res: Response, next: NextFunction) => {
    try {
      const { username } = params;
      const response = await getFollowersOfUserSvc(username);
      return res.status(200).json({
        status: 'success',
        body: response,
      }); 
    } catch (e) {
      next(new AppError("ERROR_GET_FOLLOWERS", 500));
    }
  }

  const getUserFollows = async ({ params }: Request, res: Response, next: NextFunction) => {
    try {
      const { username } = params;
      const response = await getFollowingOfUserSvc(username);
      return res.status(200).json({
        status: 'success',
        body: response,
      }); 
    } catch (e) {
      next(new AppError("ERROR_GET_FOLLOWS", 500));
    }
  }

  export { getUser, getUsers, createUser, updateUser, deleteUser, getUserFollowers, getUserFollows, getNonFollowingUsers };
