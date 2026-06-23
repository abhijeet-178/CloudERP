import prisma from "../config/prisma";

export const getMonthlyFinanceAnalytics =
async (
  tenantId: string
) => {

  ////////////////////////////////////////////////////
  // GET ENTRIES
  ////////////////////////////////////////////////////

  const entries =
    await prisma.journalEntry.findMany({

      where: {
        tenantId,
      },

      include: {

        lines: {

          include: {
            account: true,
          },
        },
      },

      orderBy: {
        entryDate: "asc",
      },
    });

  ////////////////////////////////////////////////////
  // MONTH MAP
  ////////////////////////////////////////////////////

  const monthlyData:
  Record<
    string,
    {
      month: string;
      revenue: number;
      expense: number;
      profit: number;
    }
  > = {};

  ////////////////////////////////////////////////////
  // LOOP
  ////////////////////////////////////////////////////

  for (const entry of entries) {

    const date =
      new Date(entry.entryDate);

    const month =
      `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

    ////////////////////////////////////////////////////
    // INIT
    ////////////////////////////////////////////////////

    if (!monthlyData[month]) {

      monthlyData[month] = {

        month,

        revenue: 0,

        expense: 0,

        profit: 0,
      };
    }

    ////////////////////////////////////////////////////
    // PROCESS LINES
    ////////////////////////////////////////////////////

    for (const line of entry.lines) {

      const type =
        line.account.accountType;

      ////////////////////////////////////////////////////
      // REVENUE
      ////////////////////////////////////////////////////

      if (type === "REVENUE") {

        monthlyData[month]
          .revenue +=
          Number(line.credit) -
          Number(line.debit);
      }

      ////////////////////////////////////////////////////
      // EXPENSE
      ////////////////////////////////////////////////////

      else if (
        type === "EXPENSE"
      ) {

        monthlyData[month]
          .expense +=
          Number(line.debit) -
          Number(line.credit);
      }
    }

    ////////////////////////////////////////////////////
    // CALCULATE PROFIT
    ////////////////////////////////////////////////////

    monthlyData[month]
      .profit =

      monthlyData[month]
        .revenue -

      monthlyData[month]
        .expense;
  }

  ////////////////////////////////////////////////////
  // RESPONSE
  ////////////////////////////////////////////////////

  return Object.values(
    monthlyData
  );
};