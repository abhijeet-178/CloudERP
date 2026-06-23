import {
  getDashboardCountsRepo,
  getFinanceStatsRepo,
}
from "../repositories/dashboard.repository";

export const getDashboardService =
async (tenantId: string) => {

  const counts =
    await getDashboardCountsRepo(
      tenantId
    );

  const finance =
    await getFinanceStatsRepo(
      tenantId
    );

  return {
    ...counts,
    ...finance,
  };
};

