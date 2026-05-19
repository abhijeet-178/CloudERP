import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma";
import crypto from "crypto";
// Use require to avoid missing type declaration for nodemailer
const nodemailer = require("nodemailer");

export async function signUp(
  req: Request,
  res: Response
): Promise<Response | void> {
  try {
    console.log("SignUp called with body:", req.body);
    const { email, password, fullName } = req.body;
    console.log("Extracted fields - email:", email, "password:", !!password, "fullName:", fullName);
    if (!email || !password || !fullName) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const normalizedEmail = email.toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const tenant = await prisma.tenant.create({
      data: {
        name: `${fullName}'s Company`,
      },
    });

    const newUser = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash: hashedPassword,
        name: fullName,
        tenantId: tenant.id,
        role: "TENANT_ADMIN",
      },
    });

    const token = jwt.sign(
      {
        userId: newUser.id,
        tenantId: newUser.tenantId,
        role: newUser.role,
      },
      process.env.JWT_SECRET_KEY as string,
      {
        expiresIn: "7d",
      }
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        tenantId: newUser.tenantId,
      },
      token,
    });
  } catch (error: unknown) {
    console.error("Signup error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
}

export async function login(
  req: Request,
  res: Response
): Promise<Response | void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.toLowerCase();

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        tenantId: user.tenantId,
        role: user.role,
      },
      process.env.JWT_SECRET_KEY as string,
      {
        expiresIn: "7d",
      }
    );

    res.cookie("token", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite:
        process.env.NODE_ENV === "production"
          ? "strict"
          : "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        tenantId: user.tenantId,
      },
      token,
    });
  } catch (error: any) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function logout(
  req: Request,
  res: Response
): Promise<Response | void> {
  try {
    res.clearCookie("token");

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error: any) {
    console.error("Logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function getAuthUser(
  req: Request,
  res: Response
): Promise<Response | void> {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        user: null,
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY as string
    ) as {
      userId: string;
      tenantId: string;
      role: string;
    };

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.userId,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        tenantId: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        user: null,
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error: any) {
    console.error("getAuthUser error:", error);

    return res.status(401).json({
      success: false,
      user: null,
    });
  }
}

export const forgotPassword = async (
  req: Request,
  res: Response
) => {
  try {
    const { email } = req.body

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      })
    }

    const resetToken = crypto
      .randomBytes(32)
      .toString("hex")

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex")

    const resetTokenExpiry =
      new Date(Date.now() + 10 * 60 * 1000)

    await prisma.user.update({
      where: { email },
      data: {
        resetPasswordToken: hashedToken,
        resetPasswordExpire: resetTokenExpiry,
      } as any,
    })

    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset",
      html: `
        <h2>Password Reset</h2>
        <p>Click below to reset password:</p>
        <a href="${resetUrl}">
          Reset Password
        </a>
      `,
    })

    return res.status(200).json({
      message: "Reset link sent",
    })
  } catch (error) {
    console.log(error)

    return res.status(500).json({
      message: "Internal server error",
    })
  }
}

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const token = req.params.token

    if (!token) {
      return res.status(400).json({
        message: "Token missing or invalid",
      })
    }

    const { password } = req.body

    const hashedToken = crypto
      .createHash("sha256")
      .update(Array.isArray(token) ? token[0] : token)
      .digest("hex")

    const user = await prisma.user.findFirst({
      where: {
        resetPasswordToken: hashedToken,
        resetPasswordExpire: {
          gt: new Date(),
        },
      } as any,
    })

    if (!user) {
      return res.status(400).json({
        message: "Token expired or invalid",
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash: hashedPassword,
        resetPasswordToken: null,
        resetPasswordExpire: null,
      },
    })

    return res.status(200).json({
      message: "Password reset successful",
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Internal server error",
    })
  }
}