import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { AppError } from '../utils/AppError';

export const validate = (schema: ZodSchema) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error: unknown) {
      if (error instanceof Error && 'issues' in error) {
        const zodError = error as { issues: Array<{ path: (string | number)[]; message: string }> };
        const messages = zodError.issues.map(e => `${e.path.join('.')}: ${e.message}`).join('; ');
        next(new AppError(`Validation error: ${messages}`, 400));
      } else {
        next(error);
      }
    }
  };
};
