// ===========================================================
// DASHBOARD
// Finance Behavior Dashboard
// ===========================================================

import React, { useState, useEffect, useMemo } from "react";

// Analytics
import { analyzeFinancialData } from "../analytics/financialAnalytics";
import { useTransactionsContext } from "../contexts/TransactionsContext";

// Dashboard Components
import DashboardHeader from "../components/dashboard/DashboardHeader";
import WelcomeHero from "../components/dashboard/WelcomeHero";
import KPISection from "../components/dashboard/KPISection";
import ExecutiveSummary from "../components/dashboard/ExecutiveSummary";
import AnalyticsCenter from "../components/dashboard/AnalyticsCenter";
import FinancialIntelligence from "../components/dashboard/FinancialIntelligence";
import AIInsights from "../components/dashboard/AIInsights";
import DashboardActions from "../components/dashboard/DashboardActions";
import SavingsCenter from "../components/dashboard/SavingsCenter";
import TransactionsCenter from "../components/dashboard/TransactionsCenter";
import ReportsCenter from "../components/dashboard/ReportsCenter";
import DashboardFooter from "../components/dashboard/DashboardFooter";

// ===========================================================
// DASHBOARD
// ===========================================================

export default function Dashboard() {

    // =======================================================
    // GLOBAL TRANSACTIONS (single source of truth)
    // =======================================================

    const { transactions, setTransactions } = useTransactionsContext();

    const [savings, setSavings] = useState(() => {
        try {
            const saved = localStorage.getItem("savings_goals");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [search, setSearch] = useState("");

    // =======================================================
    // CRUD OPERATIONS
    // =======================================================


    const addTransaction = (transaction) => {
        setTransactions((prev) => [...prev, transaction]);
    };

    const deleteTransaction = (id) => {
        setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    };

    const updateTransaction = (updated) => {
        setTransactions((prev) => prev.map((tx) => (tx.id === updated.id ? updated : tx)));
    };

    const clearData = () => {
        setTransactions([]);
        setSavings([]);
    };

    const refreshDashboard = () => {
        console.log("Dashboard refreshed.");
    };

    // =======================================================
    // ANALYTICS
    // =======================================================

    const analytics = useMemo(() => {
        return analyzeFinancialData(transactions);
    }, [transactions]);

    const cashFlow = analytics?.cashFlow ?? {};
    const borrowed = analytics?.borrowed ?? {};
    const breakdown = analytics?.breakdown ?? [];
    const trends = analytics?.trends ?? [];

    // Dashboard always uses STRING values
    const category =
        typeof analytics?.category === "object"
            ? analytics.category?.name ?? "Unknown"
            : analytics?.category ?? "Unknown";

    const bank =
        typeof analytics?.bank === "object"
            ? analytics.bank?.name ?? "Unknown"
            : analytics?.bank ?? "Unknown";

    const health = analytics?.health ?? 0;
    const overdraft = analytics?.overdraft ?? 0;

    // =======================================================
    // METRICS
    // =======================================================

    const {
        totalIncome = 0,
        totalExpense = 0,
        netCashFlow = 0,
    } = cashFlow;

    const {
        totalAmount: borrowedTotal = 0,
        breakdown: borrowedBreakdown = [],
    } = borrowed;

    const totalTransactions = transactions.length;
    const totalCategories = breakdown.length;
    const lastUpdated = new Date().toLocaleString();

    // =======================================================
    // GREETING
    // =======================================================

    const greeting = (() => {
        const hour = new Date().getHours();

        if (hour < 12) return "Good Morning";
        if (hour < 17) return "Good Afternoon";

        return "Good Evening";
    })();

    // =======================================================
    // SEARCH
    // =======================================================

    const filteredTransactions = useMemo(() => {

        if (!search.trim()) return transactions;

        const keyword = search.toLowerCase();

        return transactions.filter((transaction) =>
            JSON.stringify(transaction)
                .toLowerCase()
                .includes(keyword)
        );

    }, [transactions, search]);

    // =======================================================
    // KPI CARDS
    // =======================================================

    const statistics = [

        {
            title: "Income",
            value: totalIncome,
            icon: "📈",
            color: "success",
        },

        {
            title: "Expenses",
            value: totalExpense,
            icon: "📉",
            color: "danger",
        },

        {
            title: "Net Balance",
            value: netCashFlow,
            icon: "💰",
            color: "primary",
        },

        {
            title: "Transactions",
            value: totalTransactions,
            icon: "📊",
            color: "primary",
        },

    ];

    // =======================================================
    // RENDER
    // =======================================================

    return (

        <div className="dashboard-page">

            <DashboardHeader
                refreshDashboard={refreshDashboard}
                clearData={clearData}
            />

            <WelcomeHero
                greeting={greeting}
                totalTransactions={totalTransactions}
                totalCategories={totalCategories}
                health={health}
                lastUpdated={lastUpdated}
            />

            <KPISection
                statistics={statistics}
            />

            <ExecutiveSummary
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                netCashFlow={netCashFlow}
                borrowedTotal={borrowedTotal}
                totalTransactions={totalTransactions}
                totalCategories={totalCategories}
                bank={bank}
                category={category}
            />

            <AnalyticsCenter
                breakdown={breakdown}
                trends={trends}
            />

            <FinancialIntelligence
                health={health}
                category={category}
                bank={bank}
                overdraft={overdraft}
            />

            <AIInsights
                category={category}
                bank={bank}
                health={health}
                borrowedBreakdown={borrowedBreakdown}
            />

            <DashboardActions
                addTransaction={addTransaction}
                refreshDashboard={refreshDashboard}
                clearData={clearData}
            />

            <SavingsCenter
                savings={savings}
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                netCashFlow={netCashFlow}
            />

            <TransactionsCenter
                search={search}
                setSearch={setSearch}
                filteredTransactions={filteredTransactions}
                deleteTransaction={deleteTransaction}
                updateTransaction={updateTransaction}
            />

            <ReportsCenter
                transactions={transactions}
                totalTransactions={totalTransactions}
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                netCashFlow={netCashFlow}
            />

            <DashboardFooter />

        </div>

    );

}