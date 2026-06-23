
export const autoPostJournal = async (
  tx: any,
  data: {
    tenantId: string;
    referenceNo: string;
    description: string;
    debitAccountId: string;
    creditAccountId: string;
    amount: number;
  }
) => {

  return await tx.journalEntry.create({

    data: {

      tenantId: data.tenantId,

      referenceNo: data.referenceNo,

      description: data.description,

      entryDate: new Date(),

      currency: "INR",

      isPosted: true,

      lines: {

        create: [

          {
            accountId: data.debitAccountId,

            debit: data.amount,

            credit: 0,
          },

          {
            accountId: data.creditAccountId,

            debit: 0,

            credit: data.amount,
          },
        ],
      },
    },

    include: {
      lines: true,
    },
  });
};