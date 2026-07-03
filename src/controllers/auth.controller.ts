import { Request, Response, NextFunction } from "express";
import { registerNewUser, loginUser, checkPasswordSvc } from "./../services/auth.services";
import { env } from "../config/env.config";
import { AppError } from "../utils/AppError";

const authRegister = async ({ body }: Request, res: Response, next: NextFunction) => {
  try {
    const responseUser = await registerNewUser(body);
    res.send(responseUser);
  } catch (e) {
    next(new AppError("ERROR_REGISTER", 500));
  }
};

const authLogin = async ({ body }: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = body;
    const responseUser = await loginUser({ username, password });

    switch (responseUser) {
      case "NOT_FOUND_USER":
        res.status(404);
        res.send({ message: responseUser });
        break;
      case "PASSWORD_INCORRECT":
        res.status(403);
        res.send({ message: responseUser });
        break;
      default:
        const { user } = responseUser;
        res.cookie("token", responseUser.token, {
          httpOnly: true,
          secure: env.NODE_ENV === "production",
          sameSite: "strict",
          signed: true,
        });
        res.status(200).send({
          _id: user._id,
          username: user.username,
          fullname: user.fullname,
          email: user.email,
          accessToken: responseUser.token,
          profile_picture: user.profile_picture,
          banner_picture: user.banner_picture
        });
    }
  } catch (e) {
    next(new AppError("ERROR_LOGIN", 500));
  }
};

const checkPassword = async ({ body }: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = body;
    const responseUser = await checkPasswordSvc({ username, password });
    switch (responseUser) {
      case "NOT_FOUND_USER":
        return res.status(404).json({
          status: 'error',
          message: responseUser,
        });
      case "PASSWORD_INCORRECT":
        return res.status(403).json({
          status: 'error',
          message: responseUser,
        });
      default:
        return res.status(200).json({
          status: 'success',
          message: 'Contraeña correcta',
        });
    }
  } catch (e) {
    next(new AppError("ERROR_CHECK_PASSWORD", 500));
  }
};

export { authLogin, authRegister, checkPassword };
