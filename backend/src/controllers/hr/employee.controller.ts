import { Request, Response } from "express";
import prisma from "../../config/prisma";

export const createEmployee = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      firstName,
      lastName,
      phone,
      salary,
      joiningDate,
      departmentId,
      managerId,
      userId,
    } = req.body;
    const tenantId = req.user.tenantId;

    // Check manager exists
    if (managerId) {
      const manager = await prisma.employee.findFirst({
        where: {
          id: managerId,
          tenantId,
        },
      });

      if (!manager) {
        return res.status(400).json({
          success: false,
          message: "Manager not found",
        });
      }
    }

    // Check department exists
    if (departmentId) {
      const department = await prisma.department.findFirst({
        where: {
          id: departmentId,
          tenantId,
        },
      });

      if (!department) {
        return res.status(400).json({
          success: false,
          message: "Department not found",
        });
      }
    }

    // Check user exists
    if (userId) {
      const user = await prisma.user.findFirst({
        where: {
          id: userId,
          tenantId,
        },
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "User not found",
        });
      }
    }

    const employee = await prisma.employee.create({
      data: {
        tenantId,
        firstName,
        lastName,
        phone,
        salary: Number(salary),
        joiningDate: new Date(joiningDate),
        departmentId,
        managerId,
        userId,
      },

      include: {
        department: true,
        manager: true,
        user: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error,
    });
  }
};

export const getEmployees = async (
  req: Request,
  res: Response
) => {
  try {
    const tenantId = req.user.tenantId;

    const employees = await prisma.employee.findMany({
      where: {
        tenantId,
      },

      include: {
        department: true,
        manager: true,
        subordinates: true,
        user: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error,
    });
  }
};

export const getEmployeeById = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const tenantId = req.user.tenantId;

    const employee = await prisma.employee.findFirst({
      where: {
        id,
        tenantId,
      },

      include: {
        department: true,
        manager: true,
        subordinates: true,
        attendances: true,
        leaveRequests: true,
        payrolls: true,
        assignedTasks: true,
        user: true,
      },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: employee,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error,
    });
  }
};

export const updateEmployee = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const tenantId = req.user.tenantId;

    const employeeExists = await prisma.employee.findFirst({
      where: {
        id,
        tenantId,
      },
    });

    if (!employeeExists) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    const {
      firstName,
      lastName,
      phone,
      salary,
      joiningDate,
      departmentId,
      managerId,
    } = req.body;

    // Validate manager
    if (managerId) {
      const manager = await prisma.employee.findFirst({
        where: {
          id: managerId,
          tenantId,
        },
      });

      if (!manager) {
        return res.status(400).json({
          success: false,
          message: "Manager not found",
        });
      }
    }

    // Validate department
    if (departmentId) {
      const department = await prisma.department.findFirst({
        where: {
          id: departmentId,
          tenantId,
        },
      });

      if (!department) {
        return res.status(400).json({
          success: false,
          message: "Department not found",
        });
      }
    }

    const updatedEmployee = await prisma.employee.update({
      where: {
        id,
      },

      data: {
        firstName,
        lastName,
        phone,
        salary: salary ? Number(salary) : undefined,
        joiningDate: joiningDate
          ? new Date(joiningDate)
          : undefined,
        departmentId,
        managerId,
      },

      include: {
        department: true,
        manager: true,
        user: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: updatedEmployee,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error,
    });
  }
};

export const deleteEmployee = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const tenantId = req.user.tenantId;

    const employee = await prisma.employee.findFirst({
      where: {
        id,
        tenantId,
      },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    await prisma.employee.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error,
    });
  }
};