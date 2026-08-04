// ===========================================================
// AI INSIGHTS
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

import InsightCards from "../InsightCards";

export default function AIInsights({

    category,

    bank,

    health,

    borrowedBreakdown,

}) {

    return (

        <section className="dashboard-fade">

            <div className="dashboard-card">

                {/* ======================================
                    HEADER
                ======================================= */}

                <div className="dashboard-card-header">

                    <h3>

                        AI Insights

                    </h3>

                    <span className="dashboard-pill success">

                        Smart Analysis

                    </span>

                </div>

                {/* ======================================
                    INSIGHT CARDS
                ======================================= */}

                <InsightCards

                    category={category}

                    bank={bank}

                    health={health}

                    borrowedBreakdown={borrowedBreakdown}

                />

                {/* ======================================
                    FUTURE AI MODULES
                    (Phase 18+)
                ======================================= */}

                {/*
                    Future AI widgets

                    • Spending Recommendations
                    • Monthly Advice
                    • Cash Flow Prediction
                    • Financial Warnings
                    • Loan Suggestions
                    • Savings Opportunities
                    • Fraud Detection
                    • Budget Alerts
                    • Subscription Detection
                    • Investment Suggestions
                */}

            </div>

        </section>

    );

}