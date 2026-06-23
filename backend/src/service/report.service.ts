import prisma from "../config/prisma";
import { getJournalLinesRepo }
from "../repositories/report.repository";

export const getTrialBalanceService =
async (tenantId: string) => {

  const lines =
    await getJournalLinesRepo(tenantId);

  const accountMap = new Map();

  for (const line of lines) {

    const accId = line.account.id;

    if (!accountMap.has(accId)) {

      accountMap.set(accId, {
        accountCode:
          line.account.accountCode,

        accountName:
          line.account.accountName,

        debit: 0,

        credit: 0,
      });
    }

    const row = accountMap.get(accId);

    row.debit += Number(line.debit);

    row.credit += Number(line.credit);
  }

  return Array.from(accountMap.values());
};

export const getGeneralLedgerService =
async (
  tenantId: string,
  accountId: string
) => {

  const lines =
    await getJournalLinesRepo(tenantId);

  return lines.filter(
    (line) => line.accountId === accountId
  );
};

export const getProfitAndLossService =
async (
  tenantId: string
) => {

  ////////////////////////////////////////////////////
  // FETCH ACCOUNTS
  ////////////////////////////////////////////////////

  const accounts =
    await prisma.account.findMany({

      where: {
        tenantId,

        OR: [

          {
            accountType:
              "REVENUE",
          },

          {
            accountType:
              "EXPENSE",
          },
        ],
      },

      include: {

        journalLines: true,
      },
    });

  ////////////////////////////////////////////////////
  // PREPARE DATA
  ////////////////////////////////////////////////////

  let totalRevenue = 0;

  let totalExpense = 0;

  const revenueAccounts: any[] = [];

  const expenseAccounts: any[] = [];

  accounts.forEach((account) => {

    let debit = 0;

    let credit = 0;

    account.journalLines.forEach(
      (line) => {

        debit +=
          Number(line.debit);

        credit +=
          Number(line.credit);
      }
    );

    ////////////////////////////////////////////////////
    // REVENUE
    ////////////////////////////////////////////////////

    if (
      account.accountType ===
      "REVENUE"
    ) {

      const amount =
        credit - debit;

      totalRevenue += amount;

      revenueAccounts.push({

        accountCode:
          account.accountCode,

        accountName:
          account.accountName,

        amount,
      });
    }

    ////////////////////////////////////////////////////
    // EXPENSE
    ////////////////////////////////////////////////////

    if (
      account.accountType ===
      "EXPENSE"
    ) {

      const amount =
        debit - credit;

      totalExpense += amount;

      expenseAccounts.push({

        accountCode:
          account.accountCode,

        accountName:
          account.accountName,

        amount,
      });
    }
  });

  ////////////////////////////////////////////////////
  // NET PROFIT
  ////////////////////////////////////////////////////

  const netProfit =
    totalRevenue -
    totalExpense;

  return {

    revenueAccounts,

    expenseAccounts,

    summary: {

      totalRevenue,

      totalExpense,

      netProfit,
    },
  };
};

export const getBalanceSheetService =
async (
  tenantId: string
) => {

  ////////////////////////////////////////////////////
  // FETCH ACCOUNTS
  ////////////////////////////////////////////////////

  const accounts =
    await prisma.account.findMany({

      where: {

        tenantId,

        OR: [

          {
            accountType:
              "ASSET",
          },

          {
            accountType:
              "LIABILITY",
          },

          {
            accountType:
              "EQUITY",
          },
        ],
      },

      include: {

        journalLines: true,
      },
    });

  ////////////////////////////////////////////////////
  // PREPARE DATA
  ////////////////////////////////////////////////////

  let totalAssets = 0;

  let totalLiabilities = 0;

  let totalEquity = 0;

  const assets: any[] = [];

  const liabilities: any[] = [];

  const equity: any[] = [];

  ////////////////////////////////////////////////////
  // LOOP ACCOUNTS
  ////////////////////////////////////////////////////

  accounts.forEach((account) => {

    let debit = 0;

    let credit = 0;

    account.journalLines.forEach(
      (line) => {

        debit +=
          Number(line.debit);

        credit +=
          Number(line.credit);
      }
    );

    ////////////////////////////////////////////////////
    // ASSET
    ////////////////////////////////////////////////////

    if (
      account.accountType ===
      "ASSET"
    ) {

      const balance =
        debit - credit;

      totalAssets += balance;

      assets.push({

        accountCode:
          account.accountCode,

        accountName:
          account.accountName,

        balance,
      });
    }

    ////////////////////////////////////////////////////
    // LIABILITY
    ////////////////////////////////////////////////////

    if (
      account.accountType ===
      "LIABILITY"
    ) {

      const balance =
        credit - debit;

      totalLiabilities += balance;

      liabilities.push({

        accountCode:
          account.accountCode,

        accountName:
          account.accountName,

        balance,
      });
    }

    ////////////////////////////////////////////////////
    // EQUITY
    ////////////////////////////////////////////////////

    if (
      account.accountType ===
      "EQUITY"
    ) {

      const balance =
        credit - debit;

      totalEquity += balance;

      equity.push({

        accountCode:
          account.accountCode,

        accountName:
          account.accountName,

        balance,
      });
    }
  });

  ////////////////////////////////////////////////////
  // FINAL TOTAL
  ////////////////////////////////////////////////////

  const totalLiabilityAndEquity =
    totalLiabilities +
    totalEquity;

  return {

    assets,

    liabilities,

    equity,

    summary: {

      totalAssets,

      totalLiabilities,

      totalEquity,

      totalLiabilityAndEquity,

      balanced:
        totalAssets ===
        totalLiabilityAndEquity,
    },
  };
};