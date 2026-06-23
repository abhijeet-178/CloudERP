import jwt from "jsonwebtoken";

import {
  Request,
  Response,
  NextFunction,
} from "express";

export const authenticate =
(
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({

        success: false,

        message:
          "No token provided",
      });
    }

    const token =
      authHeader.split(" ")[1];

    const decoded =
      jwt.verify(

        token,

        process.env.JWT_SECRET!

      ) as any;

    req.user = {

      id:
        decoded.id,

      tenantId:
        decoded.tenantId,

      role:
        decoded.role,
    };

    next();

  } catch (error) {

    return res.status(401).json({

      success: false,

      message:
        "Invalid token",
    });
  }
};