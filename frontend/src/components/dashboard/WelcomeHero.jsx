import React from "react";

export default function WelcomeHero({
    greeting,
    totalTransactions,
    totalCategories,
    health,
    lastUpdated,
}) {
    return (

        <section className="dashboard-hero dashboard-fade">

            <div className="dashboard-hero-content">

                <h2>

                    {greeting},

                    {" "}

                    Welcome Back 👋

                </h2>

                <p>

                    Your dashboard currently contains{" "}

                    <strong>{totalTransactions}</strong>

                    {" "}transactions across{" "}

                    <strong>{totalCategories}</strong>

                    {" "}categories.

                </p>

            </div>

            <div className="dashboard-hero-side">

                <div className="dashboard-pill success">

                    Financial Health {health}/100

                </div>

                <small>

                    Last updated {lastUpdated}

                </small>

            </div>

        </section>

    );
}