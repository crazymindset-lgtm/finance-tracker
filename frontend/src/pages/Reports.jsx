import React from "react";
import ReportsCenter from "../components/dashboard/ReportsCenter";
import { useTransactionsContext } from "../contexts/TransactionsContext";
import { analyzeFinancialData } from "../analytics/financialAnalytics";

export default function Reports() {
    const { transactions } = useTransactionsContext();

    const analytics = analyzeFinancialData(transactions || []);

    const totalIncome = analytics?.cashFlow?.totalIncome ?? 0;
    const totalExpense = analytics?.cashFlow?.totalExpense ?? 0;
    const netCashFlow = analytics?.cashFlow?.netCashFlow ?? 0;

    return (
        <div className="reports-page">
            <ReportsCenter
                transactions={transactions}
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                netCashFlow={netCashFlow}
                totalTransactions={(transactions || []).length}
            />
        </div>
    );
}
