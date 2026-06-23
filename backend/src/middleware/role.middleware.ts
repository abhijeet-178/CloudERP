import { Request, Response, NextFunction }
from "express";

export const authorizeRoles =
(...roles: string[]) => {

  return (

    req: Request,

    res: Response,

    next: NextFunction

  ) => {

    ////////////////////////////////////////////////////
    // USER CHECK
    ////////////////////////////////////////////////////

    const user =
      (req as any).user;

    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "Unauthorized",
      });
    }

    ////////////////////////////////////////////////////
    // ROLE CHECK
    ////////////////////////////////////////////////////

    if (
      !roles.includes(user.role)
    ) {

      return res.status(403).json({

        success: false,

        message:
          "Access denied",
      });
    }

    next();
  };
};