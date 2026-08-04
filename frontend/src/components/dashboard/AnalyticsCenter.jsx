// ===========================================================
// ANALYTICS CENTER
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

import PieChartCard from "../charts/PieChartCard";
import BarChartCard from "../charts/BarChartCard";

export default function AnalyticsCenter({

    breakdown,

    trends,

}) {

    return (

        <section className="dashboard-analytics dashboard-fade">

            {/* ======================================
                SECTION HEADER
            ======================================= */}

            <div className="dashboard-section-header">

                <div>

                    <h2>

                        Financial Analytics

                    </h2>

                    <p>

                        Visual overview of your financial behaviour.

                    </p>

                </div>

            </div>

            {/* ======================================
                ANALYTICS GRID
            ======================================= */}

            <div className="dashboard-analytics-grid dashboard-analytics-grid-responsive">

                <PieChartCard

                    title="Expense Breakdown"

                    data={breakdown}

                />

                <BarChartCard

                    title="Monthly Spending Trend"

                    data={trends}

                />

            </div>

            {/* ======================================
                FUTURE ANALYTICS
            ======================================= */}

            {/*
                Future Dashboard Analytics

                • Income vs Expense Trend
                • Net Worth Trend
                • Cash Flow Timeline
                • Monthly Comparison
                • Spending Heat Map
                • AI Forecast Charts
                • Behavioral Score Charts
                • Savings Analytics
                • Loan Analytics

            */}

        </section>

    );

}