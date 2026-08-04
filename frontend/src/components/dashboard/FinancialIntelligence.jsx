// ===========================================================
// FINANCIAL INTELLIGENCE
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

export default function FinancialIntelligence({

    health = 0,

    category = "Unknown",

    bank = "Unknown",

    overdraft = 0,

}) {

    return (

        <section className="dashboard-intelligence dashboard-fade">

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Financial Intelligence

                    </h3>

                    <span className="dashboard-pill primary">

                        AI Powered

                    </span>

                </div>

                <div className="dashboard-summary-grid">

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Financial Health

                        </span>

                        <strong>

                            {health}/100

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Top Spending Category

                        </span>

                        <strong>

                            {category}

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Primary Institution

                        </span>

                        <strong>

                            {bank}

                        </strong>

                    </div>

                    <div className="dashboard-summary-item">

                        <span className="dashboard-summary-label">

                            Overdraft Usage

                        </span>

                        <strong>

                            {overdraft}

                        </strong>

                    </div>

                </div>

            </div>

        </section>

    );

}