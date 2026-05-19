import { Request, Response } from "express";
import prisma from "../../config/prisma";

export const createPayroll = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      employeeId,
      basicSalary,
      bonus,
      deductions,
      paymentDate,
    } = req.body;

    const netSalary =
      basicSalary + bonus - deductions;

    const payroll = await prisma.payroll.create({
      data: {
        employeeId,
        basicSalary,
        bonus,
        deductions,
        netSalary,
        paymentDate: new Date(paymentDate),
      },

      include: {
        employee: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: payroll,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};