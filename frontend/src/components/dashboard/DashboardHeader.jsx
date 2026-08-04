import React from "react";

export default function DashboardHeader({
    refreshDashboard,
    clearData,
}) {
    return (
        <header className="dashboard-header">

            <div className="dashboard-header-left">

                <div className="dashboard-title-group">

                    <span className="dashboard-live">
                        Live
                    </span>

                    <h1 className="dashboard-title">
                        Finance Behavior Dashboard
                    </h1>

                    <p className="dashboard-subtitle">
                        Smart financial intelligence powered by behavioral analytics.
                    </p>

                </div>

            </div>

            <div className="dashboard-header-right">

                <button
                    className="dashboard-button dashboard-button-secondary"
                    onClick={refreshDashboard}
                >
                    🔄 Refresh
                </button>

                <button
                    className="dashboard-button dashboard-button-danger"
                    onClick={clearData}
                >
                    🗑 Clear
                </button>

            </div>

        </header>
    );
}