// ===========================================================
// SAVINGS CENTER
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

export default function SavingsCenter({

    totalIncome = 0,

    totalExpense = 0,

    netCashFlow = 0,

    savings = [],

}) {

    // =======================================================
    // SAVINGS METRICS
    // =======================================================

    const estimatedSavings = Math.max(netCashFlow, 0);

    const savingsRate =

        totalIncome > 0

            ? ((estimatedSavings / totalIncome) * 100).toFixed(1)

            : 0;

    // =======================================================

    return (

        <section className="dashboard-savings dashboard-fade">

            {/* ==========================================
                SAVINGS OVERVIEW
            =========================================== */}

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Savings Center

                    </h3>

                    <span className="dashboard-pill success">

                        Wealth Building

                    </span>

                </div>

                <div className="dashboard-summary-grid">

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Estimated Savings

                        </span>

                        <strong>

                            KES {estimatedSavings.toLocaleString()}

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Savings Rate

                        </span>

                        <strong>

                            {savingsRate}%

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Monthly Surplus

                        </span>

                        <strong>

                            KES {netCashFlow.toLocaleString()}

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Goal Status

                        </span>

                        <strong>

                            {estimatedSavings > 0 ? "Growing" : "Needs Improvement"}

                        </strong>

                    </div>

                </div>

            </div>

            {/* ==========================================
                SAVINGS GOALS
            =========================================== */}

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Savings Goals

                    </h3>

                </div>

                {

                    savings.length === 0 ? (

                        <div className="dashboard-empty-state">

                            <p>

                                No savings goals created yet.

                            </p>

                            <small>

                                Create your first savings goal to begin tracking your progress.

                            </small>

                        </div>

                    ) : (

                        <div className="dashboard-savings-grid">

                            {

                                savings.map((goal) => {

                                    const percentage = Math.min(

                                        100,

                                        Math.round(

                                            (goal.saved / goal.target) * 100

                                        )

                                    );

                                    return (

                                        <div

                                            key={goal.id}

                                            className="dashboard-card savings-goal-card"

                                        >

                                            <h4>

                                                {goal.name}

                                            </h4>

                                            <p>

                                                KES {goal.saved.toLocaleString()}

                                                {" "}of{" "}

                                                KES {goal.target.toLocaleString()}

                                            </p>

                                            <div className="progress-bar">

                                                <div

                                                    className="progress-fill"

                                                    style={{

                                                        width: `${percentage}%`

                                                    }}

                                                />

                                            </div>

                                            <strong>

                                                {percentage}% Complete

                                            </strong>

                                        </div>

                                    );

                                })

                            }

                        </div>

                    )

                }

            </div>

            {/* ==========================================
                UPCOMING FEATURES
            =========================================== */}

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Planned Savings Features

                    </h3>

                </div>

                <ul className="dashboard-feature-list">

                    <li>✔ Savings Goals</li>

                    <li>✔ Emergency Fund Tracker</li>

                    <li>✔ Investment Portfolio</li>

                    <li>✔ Monthly Saving Targets</li>

                    <li>✔ AI Saving Recommendations</li>

                    <li>✔ Goal Completion Forecast</li>

                    <li>✔ Retirement Planner</li>

                    <li>✔ Wealth Growth Projection</li>

                </ul>

            </div>

        </section>

    );

}