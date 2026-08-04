// ===========================================================
// REPORTS CENTER
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

export default function ReportsCenter({

    transactions = [],

    totalIncome = 0,

    totalExpense = 0,

    netCashFlow = 0,

    totalTransactions = 0,

}) {

    return (

        <section className="dashboard-reports dashboard-fade">

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Reports Center

                    </h3>

                    <span className="dashboard-pill primary">

                        Reports

                    </span>

                </div>

                <div className="dashboard-summary-grid">

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Income Report

                        </span>

                        <strong>

                            KES {Number(totalIncome).toLocaleString()}

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Expense Report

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

                            Transactions

                        </span>

                        <strong>

                            {totalTransactions}

                        </strong>

                    </div>

                </div>

            </div>

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Export Options

                    </h3>

                </div>

                <div className="dashboard-actions-grid">

                    <button

                        className="dashboard-button dashboard-button-primary"

                        onClick={() => console.log("PDF Export", transactions)}

                    >

                        📄 Export PDF

                    </button>

                    <button

                        className="dashboard-button dashboard-button-secondary"

                        onClick={() => console.log("Excel Export", transactions)}

                    >

                        📊 Export Excel

                    </button>

                    <button

                        className="dashboard-button dashboard-button-secondary"

                        onClick={() => console.log("CSV Export", transactions)}

                    >

                        📁 Export CSV

                    </button>

                </div>

            </div>

        </section>

    );

}