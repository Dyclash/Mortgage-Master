interface MortgageInputs {
  homePrice: string;
  downPayment: string;
  downPaymentPercent: string;
  loanTerm: string;
  interestRate: string;
  propertyTax: string;
  insurance: string;
  pmi: string;
}

interface Calculations {
  loanAmount: number;
  monthlyPayment: number;
  breakdown: {
    principalInterest: number;
    propertyTax: number;
    insurance: number;
    pmi: number;
    total: number;
  };
  totalInterest: number;
  totalPayment: number;
  payoffDate: Date;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const formatCurrencyWhole = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export function generatePdfHtml(inputs: MortgageInputs, calculations: Calculations): string {
  const generatedDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Mortgage Calculation Summary</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          color: #1f2937;
          line-height: 1.5;
          padding: 40px;
          max-width: 800px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          margin-bottom: 40px;
          padding-bottom: 20px;
          border-bottom: 2px solid #2563eb;
        }
        .header h1 {
          color: #2563eb;
          font-size: 28px;
          margin-bottom: 8px;
        }
        .header .date {
          color: #6b7280;
          font-size: 14px;
        }
        .section {
          margin-bottom: 32px;
        }
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 1px solid #e5e7eb;
        }
        .monthly-payment {
          text-align: center;
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
          padding: 32px;
          border-radius: 12px;
          margin-bottom: 32px;
        }
        .monthly-payment .label {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 8px;
        }
        .monthly-payment .amount {
          font-size: 42px;
          font-weight: 700;
          color: #2563eb;
        }
        .table {
          width: 100%;
          border-collapse: collapse;
        }
        .table th,
        .table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #e5e7eb;
        }
        .table th {
          background-color: #f9fafb;
          font-weight: 600;
          color: #6b7280;
          font-size: 12px;
          text-transform: uppercase;
        }
        .table td.value {
          text-align: right;
          font-weight: 500;
        }
        .breakdown-table td:first-child {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .color-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          display: inline-block;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 24px;
        }
        .metric-card {
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
          text-align: center;
        }
        .metric-card .label {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        .metric-card .value {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
        }
        .footer {
          margin-top: 48px;
          padding-top: 24px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
        }
        .footer .disclaimer {
          font-size: 12px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
        }
        @media print {
          body {
            padding: 20px;
          }
          .monthly-payment {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Mortgage Calculator Pro</h1>
        <p class="date">Generated on ${generatedDate}</p>
      </div>

      <div class="monthly-payment">
        <p class="label">Estimated Monthly Payment</p>
        <p class="amount">${formatCurrency(calculations.monthlyPayment)}</p>
      </div>

      <div class="section">
        <h2 class="section-title">Loan Details</h2>
        <table class="table">
          <tbody>
            <tr>
              <td>Home Price</td>
              <td class="value">${formatCurrencyWhole(parseFloat(inputs.homePrice) || 0)}</td>
            </tr>
            <tr>
              <td>Down Payment</td>
              <td class="value">${formatCurrencyWhole(parseFloat(inputs.downPayment) || 0)} (${inputs.downPaymentPercent}%)</td>
            </tr>
            <tr>
              <td>Loan Amount</td>
              <td class="value">${formatCurrencyWhole(calculations.loanAmount)}</td>
            </tr>
            <tr>
              <td>Loan Term</td>
              <td class="value">${inputs.loanTerm} years</td>
            </tr>
            <tr>
              <td>Interest Rate</td>
              <td class="value">${inputs.interestRate}%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="section">
        <h2 class="section-title">Monthly Payment Breakdown</h2>
        <table class="table breakdown-table">
          <thead>
            <tr>
              <th>Component</th>
              <th style="text-align: right;">Monthly Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="color-dot" style="background: #2563eb;"></span> Principal & Interest</td>
              <td class="value">${formatCurrency(calculations.breakdown.principalInterest)}</td>
            </tr>
            <tr>
              <td><span class="color-dot" style="background: #3b82f6;"></span> Property Tax</td>
              <td class="value">${formatCurrency(calculations.breakdown.propertyTax)}</td>
            </tr>
            <tr>
              <td><span class="color-dot" style="background: #10b981;"></span> Home Insurance</td>
              <td class="value">${formatCurrency(calculations.breakdown.insurance)}</td>
            </tr>
            ${calculations.breakdown.pmi > 0 ? `
            <tr>
              <td><span class="color-dot" style="background: #f59e0b;"></span> PMI</td>
              <td class="value">${formatCurrency(calculations.breakdown.pmi)}</td>
            </tr>
            ` : ''}
            <tr style="font-weight: 600; background: #f9fafb;">
              <td>Total Monthly Payment</td>
              <td class="value">${formatCurrency(calculations.breakdown.total)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="section">
        <h2 class="section-title">Loan Summary</h2>
        <div class="metrics-grid">
          <div class="metric-card">
            <p class="label">Total Interest Paid</p>
            <p class="value">${formatCurrencyWhole(calculations.totalInterest)}</p>
          </div>
          <div class="metric-card">
            <p class="label">Total Amount Paid</p>
            <p class="value">${formatCurrencyWhole(calculations.totalPayment)}</p>
          </div>
          <div class="metric-card">
            <p class="label">Payoff Date</p>
            <p class="value">${calculations.payoffDate.toLocaleDateString("en-US", { month: "short", year: "numeric" })}</p>
          </div>
        </div>
      </div>

      <div class="footer">
        <p class="disclaimer">
          This calculation is an estimate only and may differ from actual loan terms. 
          Property taxes, insurance, and PMI may vary. 
          Please consult with a mortgage professional for accurate quotes and personalized advice.
        </p>
      </div>
    </body>
    </html>
  `;
}
