// ===========================================================
// DASHBOARD ACTIONS
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

import TransactionForm from "../TransactionForm";

export default function DashboardActions({

    addTransaction,

    refreshDashboard,

    clearData,

}) {

    return (

        <section className="dashboard-actions-section dashboard-fade">

            {/* ======================================
                ACTION BUTTONS
            ======================================= */}

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Dashboard Actions

                    </h3>

                    <span className="dashboard-pill primary">

                        Controls

                    </span>

                </div>

                <div className="dashboard-actions-grid">

                    <button

                        className="dashboard-button dashboard-button-primary"

                        onClick={refreshDashboard}

                    >

                        🔄 Refresh Dashboard

                    </button>

                    <button

                        className="dashboard-button dashboard-button-danger"

                        onClick={clearData}

                    >

                        🗑 Clear All Transactions

                    </button>

                    <button

                        className="dashboard-button dashboard-button-secondary"

                        onClick={() => console.log("Export Coming Soon")}

                    >

                        📄 Export Data

                    </button>

                    <button

                        className="dashboard-button dashboard-button-secondary"

                        onClick={() => console.log("Import Coming Soon")}

                    >

                        📥 Import Data

                    </button>

                </div>

            </div>

            {/* ======================================
                TRANSACTION FORM
            ======================================= */}

            <TransactionForm

                onSubmit={addTransaction}

            />

            {/* ======================================
                FUTURE FEATURES
            ======================================= */}

            {/*
                Future additions

                • CSV Import

                • Excel Import

                • PDF Export

                • Cloud Backup

                • Restore Backup

                • Auto Sync

                • Share Report

                • Print Dashboard

                • Multi-user Sync

                • AI Auto Categorization
            */}

        </section>

    );

}