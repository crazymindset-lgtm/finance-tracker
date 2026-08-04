// ===========================================================
// TRANSACTIONS CENTER
// Finance Behavior Dashboard
// ===========================================================

import React from "react";
import TransactionTable from "../TransactionTable";

export default function TransactionsCenter({

    search = "",

    setSearch = () => {},

    filteredTransactions = [],

}) {

    return (

        <section className="dashboard-savings dashboard-fade">

            <div className="dashboard-card">

                <div className="dashboard-card-header">

                    <h3>

                        Transactions

                    </h3>

                    <span className="dashboard-pill primary">

                        Live

                    </span>

                </div>

                <div className="form-group" style={{ marginBottom: "var(--spacing-md)" }}>

                    <input

                        className="input-field"

                        value={search}

                        onChange={(event) => setSearch(event.target.value)}

                        placeholder="Search transactions"

                    />

                </div>

                <TransactionTable transactions={filteredTransactions} />

            </div>

        </section>

    );

}