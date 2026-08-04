// ===========================================================
// EXECUTIVE SUMMARY
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

export default function ExecutiveSummary({

    totalIncome = 0,

    totalExpense = 0,

    netCashFlow = 0,

    borrowedTotal = 0,

    totalTransactions = 0,

    totalCategories = 0,

    bank = "Unknown",

    category = "Unknown",

}) {

    return (

        <section className="dashboard-executive dashboard-fade">

            <div className="dashboard-executive-left">

                <div className="dashboard-card">

                    <div className="dashboard-card-header">

                        <h3>Executive Summary</h3>

                        <span className="dashboard-pill primary">

                            Overview

                        </span>

                    </div>

                    <div className="dashboard-summary-grid">

                        <div className="dashboard-summary-item">

                            <span className="dashboard-summary-label">

                                Total Income

                            </span>

                            <strong>

                                KES {Number(totalIncome).toLocaleString()}

                            </strong>

                        </div>

                        <div className="dashboard-summary-item">

                            <span className="dashboard-summary-label">

                                Total Expenses

                            </span>

                            <strong>

                                KES {Number(totalExpense).toLocaleString()}

                            </strong>

                        </div>

                        <div className="dashboard-summary-item">

                            <span className="dashboard-summary-label">

                                Net Cash Flow

                            </span>

                            <strong>

                                KES {Number(netCashFlow).toLocaleString()}

                            </strong>

                        </div>

                        <div className="dashboard-summary-item">

                            <span className="dashboard-summary-label">

                                Borrowed Spending

                            </span>

                            <strong>

                                KES {Number(borrowedTotal).toLocaleString()}

                            </strong>

                        </div>

                    </div>

                </div>

            </div>

            <div className="dashboard-executive-right">

                <div className="dashboard-card">

                    <div className="dashboard-card-header">

                        <h3>Financial Snapshot</h3>

                    </div>

                    <ul className="dashboard-snapshot-list">

                        <li>

                            <span>Transactions</span>

                            <strong>{totalTransactions}</strong>

                        </li>

                        <li>

                            <span>Categories</span>

                            <strong>{totalCategories}</strong>

                        </li>

                        <li>

                            <span>Primary Bank</span>

                            <strong>{bank}</strong>

                        </li>

                        <li>

                            <span>Top Spending Category</span>

                            <strong>{category}</strong>

                        </li>

                    </ul>

                </div>

            </div>

        </section>

    );

}