// Use require to avoid missing type declaration for 'pdfkit'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const PDFDocument = require("pdfkit");

// Use require to avoid missing type declaration for 'exceljs'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const ExcelJS = require("exceljs");

export const generateBalanceSheetPDF =
async (
  data: any,
  res: any
) => {

  const doc =
    new PDFDocument();

  ////////////////////////////////////////////////////
  // RESPONSE HEADERS
  ////////////////////////////////////////////////////

  res.setHeader(
    "Content-Type",
    "application/pdf"
  );

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=balance-sheet.pdf"
  );

  doc.pipe(res);

  ////////////////////////////////////////////////////
  // TITLE
  ////////////////////////////////////////////////////

  doc
    .fontSize(22)
    .text(
      "Balance Sheet",
      {
        align: "center",
      }
    );

  doc.moveDown();

  ////////////////////////////////////////////////////
  // ASSETS
  ////////////////////////////////////////////////////

  doc
    .fontSize(18)
    .text("Assets");

  data.assets.forEach(
    (item: any) => {

      doc
        .fontSize(12)
        .text(

          `${item.accountCode} - ${item.accountName} : ₹${item.balance}`

        );
    }
  );

  doc.moveDown();

  ////////////////////////////////////////////////////
  // LIABILITIES
  ////////////////////////////////////////////////////

  doc
    .fontSize(18)
    .text("Liabilities");

  data.liabilities.forEach(
    (item: any) => {

      doc
        .fontSize(12)
        .text(

          `${item.accountCode} - ${item.accountName} : ₹${item.balance}`

        );
    }
  );

  doc.moveDown();

  ////////////////////////////////////////////////////
  // EQUITY
  ////////////////////////////////////////////////////

  doc
    .fontSize(18)
    .text("Equity");

  data.equity.forEach(
    (item: any) => {

      doc
        .fontSize(12)
        .text(

          `${item.accountCode} - ${item.accountName} : ₹${item.balance}`

        );
    }
  );

  doc.moveDown();

  ////////////////////////////////////////////////////
  // SUMMARY
  ////////////////////////////////////////////////////

  doc
    .fontSize(16)
    .text(

      `Total Assets : ₹${data.summary.totalAssets}`

    );

  doc.text(

    `Total Liability + Equity : ₹${data.summary.totalLiabilityAndEquity}`

  );

  doc.text(

    `Balanced : ${data.summary.balanced}`

  );

  ////////////////////////////////////////////////////
  // END
  ////////////////////////////////////////////////////

  doc.end();
};

export const generateBalanceSheetExcel =
async (
  data: any,
  res: any
) => {

  const workbook =
    new ExcelJS.Workbook();

  const sheet =
    workbook.addWorksheet(
      "Balance Sheet"
    );

  ////////////////////////////////////////////////////
  // HEADERS
  ////////////////////////////////////////////////////

  sheet.columns = [

    {
      header:
        "Account Code",

      key:
        "accountCode",

      width: 20,
    },

    {
      header:
        "Account Name",

      key:
        "accountName",

      width: 35,
    },

    {
      header:
        "Balance",

      key:
        "balance",

      width: 20,
    },
  ];

  ////////////////////////////////////////////////////
  // ASSETS
  ////////////////////////////////////////////////////

  sheet.addRow([]);

  sheet.addRow([
    "ASSETS"
  ]);

  data.assets.forEach(
    (item: any) => {

      sheet.addRow({

        accountCode:
          item.accountCode,

        accountName:
          item.accountName,

        balance:
          item.balance,
      });
    }
  );

  ////////////////////////////////////////////////////
  // LIABILITIES
  ////////////////////////////////////////////////////

  sheet.addRow([]);

  sheet.addRow([
    "LIABILITIES"
  ]);

  data.liabilities.forEach(
    (item: any) => {

      sheet.addRow({

        accountCode:
          item.accountCode,

        accountName:
          item.accountName,

        balance:
          item.balance,
      });
    }
  );

  ////////////////////////////////////////////////////
  // EQUITY
  ////////////////////////////////////////////////////

  sheet.addRow([]);

  sheet.addRow([
    "EQUITY"
  ]);

  data.equity.forEach(
    (item: any) => {

      sheet.addRow({

        accountCode:
          item.accountCode,

        accountName:
          item.accountName,

        balance:
          item.balance,
      });
    }
  );

  ////////////////////////////////////////////////////
  // RESPONSE
  ////////////////////////////////////////////////////

  res.setHeader(

    "Content-Type",

    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );

  res.setHeader(

    "Content-Disposition",

    "attachment; filename=balance-sheet.xlsx"
  );

  await workbook.xlsx.write(
    res
  );

  res.end();
};