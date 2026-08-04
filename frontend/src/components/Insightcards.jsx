// ===========================================================
// INSIGHT CARDS
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

export default function InsightCards({
    category,
    bank,
    health = 0,
    borrowedBreakdown = [],
}) {

    // =======================================================
    // Normalize incoming values
    // Handles:
    // category = "Food"
    // category = { name: "Food", value: 25000 }
    // =======================================================

    const categoryName =
        typeof category === "object" && category !== null
            ? category.name || "N/A"
            : category || "N/A";

    const bankName =
        typeof bank === "object" && bank !== null
            ? bank.name || "Unknown"
            : bank || "Unknown";

    // =======================================================
    // Borrowed Spending Total
    // =======================================================

    const borrowedTotal = Array.isArray(borrowedBreakdown)
        ? borrowedBreakdown.reduce(
              (sum, item) => sum + (Number(item.amount) || 0),
              0
          )
        : 0;

    // =======================================================
    // Health Badge
    // =======================================================

    const healthBadgeClass =
        health >= 75
            ? "success"
            : health >= 50
            ? "warning"
            : "danger";

    const healthIcon =
        health >= 75
            ? "✨"
            : health >= 50
            ? "⚠️"
            : "🔴";

    const healthText =
        health >= 75
            ? "Excellent"
            : health >= 50
            ? "Fair"
            : "Needs Improvement";

    // =======================================================
    // Render
    // =======================================================

    return (
        <div className="kpi-grid">

            {/* Top Category */}

            <div className="insight-card card-stagger">

                <div className="insight-card-header">
                    <div className="insight-card-label">
                        Top Category
                    </div>

                    <div className="insight-card-badge">
                        📊
                    </div>
                </div>

                <div className="insight-card-content">

                    <div className="insight-card-primary">
                        {categoryName}
                    </div>

                    <div className="insight-card-secondary">
                        Highest spending category
                    </div>

                </div>

            </div>

            {/* Primary Bank */}

            <div className="insight-card card-stagger">

                <div className="insight-card-header">

                    <div className="insight-card-label">
                        Primary Bank
                    </div>

                    <div className="insight-card-badge">
                        🏦
                    </div>

                </div>

                <div className="insight-card-content">

                    <div className="insight-card-primary">
                        {bankName}
                    </div>

                    <div className="insight-card-secondary">
                        Most frequently used
                    </div>

                </div>

            </div>

            {/* Financial Health */}

            <div className="insight-card card-stagger">

                <div className="insight-card-header">

                    <div className="insight-card-label">
                        Financial Health
                    </div>

                    <div className={`insight-card-badge ${healthBadgeClass}`}>
                        {healthIcon}
                    </div>

                </div>

                <div className="insight-card-content">

                    <div className="insight-card-primary">
                        {health}/100
                    </div>

                    <div className="insight-card-secondary">
                        {healthText}
                    </div>

                </div>

            </div>

            {/* Borrowed Spending */}

            <div className="insight-card card-stagger">

                <div className="insight-card-header">

                    <div className="insight-card-label">
                        Borrowed Spending
                    </div>

                    <div className="insight-card-badge warning">
                        💳
                    </div>

                </div>

                <div className="insight-card-content">

                    {borrowedTotal > 0 ? (
                        <>
                            <div className="insight-card-primary">
                                KES {borrowedTotal.toLocaleString()}
                            </div>

                            <div className="insight-card-secondary">
                                Across {borrowedBreakdown.length} categories
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="insight-card-primary">
                                None
                            </div>

                            <div className="insight-card-secondary">
                                No borrowed spending detected
                            </div>
                        </>
                    )}

                </div>

            </div>

        </div>
    );
}