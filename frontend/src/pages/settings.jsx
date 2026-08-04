import React, { useEffect, useMemo, useState } from "react";
import { analyzeFinancialData } from "../analytics/financialAnalytics";
import { useTransactionsContext } from "../contexts/TransactionsContext";

const defaultPreferences = {
    name: "Ava Thompson",
    currency: "USD",
    region: "Nairobi, KE",
    darkMode: true,
    notifications: true,
    refresh: "Every 5 min",
    smartInsights: true,
    spendingAlerts: true,
    savingsSuggestions: true,
};

export default function Settings() {
    const { transactions } = useTransactionsContext();
    const [activeSection, setActiveSection] = useState("profile");
    const [preferences, setPreferences] = useState(() => {
        if (typeof window === "undefined") return defaultPreferences;

        try {
            const saved = window.localStorage.getItem("finsight-settings");
            return saved ? { ...defaultPreferences, ...JSON.parse(saved) } : defaultPreferences;
        } catch {
            return defaultPreferences;
        }
    });

    useEffect(() => {
        if (typeof window === "undefined") return;

        try {
            window.localStorage.setItem("finsight-settings", JSON.stringify(preferences));
        } catch {
            // ignore storage failures
        }
    }, [preferences]);

    const analytics = useMemo(() => analyzeFinancialData(transactions), [transactions]);

    const summaryItems = [
        {
            title: "Transactions",
            value: transactions.length,
            description: "Tracked activity in your history",
            icon: "🧾",
        },
        {
            title: "Income",
            value: new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: preferences.currency,
                maximumFractionDigits: 0,
            }).format(analytics?.cashFlow?.totalIncome || 0),
            description: "Current income total",
            icon: "📈",
        },
        {
            title: "Spend",
            value: new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: preferences.currency,
                maximumFractionDigits: 0,
            }).format(analytics?.cashFlow?.totalExpense || 0),
            description: "Tracked expense total",
            icon: "📉",
        },
    ];

    const sections = [
        { id: "profile", label: "Profile", icon: "👤" },
        { id: "preferences", label: "Preferences", icon: "⚙️" },
        { id: "data", label: "Data", icon: "💾" },
        { id: "ai", label: "AI", icon: "🤖" },
        { id: "about", label: "About", icon: "ℹ️" },
    ];

    const storageStatus = typeof window !== "undefined" && window.localStorage ? "Available" : "Unavailable";
    const databaseStatus = transactions.length > 0 ? "Connected · local cache active" : "Ready · waiting for transactions";

    const updatePreference = (key, value) => {
        setPreferences((prev) => ({ ...prev, [key]: value }));
    };

    return (
        <div className="settings-page fade-in">
            <div className="settings-header">
                <div className="settings-header-left">
                    <h1 className="settings-title">Settings</h1>
                    <p className="settings-subtitle">
                        Manage your profile, automation preferences, and data controls without leaving the dashboard experience.
                    </p>
                </div>

                <div className="settings-header-right">
                    <button className="btn btn-primary">Save Changes</button>
                    <button className="btn btn-secondary">Refresh</button>
                </div>
            </div>

            <div className="settings-layout">
                <aside className="settings-sidebar sidebar-transition">
                    <h3 className="settings-sidebar-title">Quick Access</h3>
                    <div className="settings-nav">
                        {sections.map((section) => (
                            <button
                                key={section.id}
                                type="button"
                                className={`settings-nav-item ${activeSection === section.id ? "active" : ""}`}
                                onClick={() => setActiveSection(section.id)}
                            >
                                <span className="settings-nav-icon">{section.icon}</span>
                                <span>{section.label}</span>
                            </button>
                        ))}
                    </div>
                </aside>

                <div className="settings-content">
                    <div className="settings-overview">
                        {summaryItems.map((item) => (
                            <div key={item.title} className="settings-summary card-hover">
                                <div className="settings-summary-top">
                                    <div>
                                        <div className="settings-summary-title">{item.title}</div>
                                        <div className="settings-summary-value">{item.value}</div>
                                    </div>
                                    <div className="settings-summary-icon">{item.icon}</div>
                                </div>
                                <div className="settings-summary-desc">{item.description}</div>
                            </div>
                        ))}
                    </div>

                    {activeSection === "profile" && (
                        <section className="settings-section slide-up">
                            <div className="settings-section-header">
                                <div>
                                    <h2 className="settings-section-title">Profile</h2>
                                    <p className="settings-section-subtitle">Your identity and regional defaults.</p>
                                </div>
                            </div>

                            <div className="settings-profile">
                                <div className="profile-card">
                                    <div className="profile-avatar">AT</div>
                                    <h3 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>{preferences.name}</h3>
                                    <p className="text-muted">Finance Behavior • Premium</p>
                                </div>

                                <div className="dashboard-card">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">User name</label>
                                            <input
                                                className="input"
                                                value={preferences.name}
                                                onChange={(event) => updatePreference("name", event.target.value)}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Currency</label>
                                            <select
                                                className="input"
                                                value={preferences.currency}
                                                onChange={(event) => updatePreference("currency", event.target.value)}
                                            >
                                                <option value="USD">USD</option>
                                                <option value="EUR">EUR</option>
                                                <option value="KES">KES</option>
                                                <option value="GBP">GBP</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group" style={{ marginTop: "1rem" }}>
                                        <label className="form-label">Region</label>
                                        <input
                                            className="input"
                                            value={preferences.region}
                                            onChange={(event) => updatePreference("region", event.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeSection === "preferences" && (
                        <section className="settings-section slide-up">
                            <div className="settings-section-header">
                                <div>
                                    <h2 className="settings-section-title">Preferences</h2>
                                    <p className="settings-section-subtitle">Control how your workspace behaves.</p>
                                </div>
                            </div>

                            <div className="dashboard-card" style={{ gap: "1rem" }}>
                                {[
                                    { key: "darkMode", label: "Dark Mode", description: "Use the premium dark dashboard theme" },
                                    { key: "notifications", label: "Notifications", description: "Receive updates about activity and insights" },
                                ].map((item) => (
                                    <div key={item.key} className="surface-soft" style={{ padding: "1rem 1.1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                                        <div>
                                            <strong>{item.label}</strong>
                                            <div className="text-muted" style={{ marginTop: "0.3rem" }}>{item.description}</div>
                                        </div>
                                        <button
                                            type="button"
                                            className={`btn ${preferences[item.key] ? "btn-primary" : "btn-secondary"}`}
                                            onClick={() => updatePreference(item.key, !preferences[item.key])}
                                        >
                                            {preferences[item.key] ? "On" : "Off"}
                                        </button>
                                    </div>
                                ))}

                                <div className="surface-soft" style={{ padding: "1rem 1.1rem" }}>
                                    <label className="form-label">Dashboard refresh</label>
                                    <select
                                        className="input"
                                        value={preferences.refresh}
                                        onChange={(event) => updatePreference("refresh", event.target.value)}
                                        style={{ marginTop: "0.6rem" }}
                                    >
                                        <option value="Every 5 min">Every 5 min</option>
                                        <option value="Every 15 min">Every 15 min</option>
                                        <option value="Every hour">Every hour</option>
                                    </select>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeSection === "data" && (
                        <section className="settings-section slide-up">
                            <div className="settings-section-header">
                                <div>
                                    <h2 className="settings-section-title">Data</h2>
                                    <p className="settings-section-subtitle">Import, export, or secure your transaction history.</p>
                                </div>
                            </div>

                            <div className="dashboard-card" style={{ gap: "1rem" }}>
                                {[
                                    { label: "Import", hint: "Bring in CSV or manual records", action: "Import" },
                                    { label: "Export", hint: "Download your current data snapshot", action: "Export" },
                                    { label: "Backup", hint: "Create a local backup copy", action: "Backup" },
                                    { label: "Reset", hint: "Clear the current session data", action: "Reset" },
                                ].map((item) => (
                                    <div key={item.label} className="surface-soft" style={{ padding: "1rem 1.1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                                        <div>
                                            <strong>{item.label}</strong>
                                            <div className="text-muted" style={{ marginTop: "0.3rem" }}>{item.hint}</div>
                                        </div>
                                        <button type="button" className="btn btn-secondary">{item.action}</button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {activeSection === "ai" && (
                        <section className="settings-section slide-up">
                            <div className="settings-section-header">
                                <div>
                                    <h2 className="settings-section-title">AI Preferences</h2>
                                    <p className="settings-section-subtitle">Tune the intelligence layer that guides your insights.</p>
                                </div>
                            </div>

                            <div className="dashboard-card" style={{ gap: "1rem" }}>
                                {[
                                    { key: "smartInsights", label: "Smart Insights", description: "Surface personalized recommendations" },
                                    { key: "spendingAlerts", label: "Spending Alerts", description: "Flag unusual or risky spending patterns" },
                                    { key: "savingsSuggestions", label: "Savings Suggestions", description: "Suggest opportunities to build momentum" },
                                ].map((item) => (
                                    <div key={item.key} className="surface-soft" style={{ padding: "1rem 1.1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                                        <div>
                                            <strong>{item.label}</strong>
                                            <div className="text-muted" style={{ marginTop: "0.3rem" }}>{item.description}</div>
                                        </div>
                                        <button
                                            type="button"
                                            className={`btn ${preferences[item.key] ? "btn-primary" : "btn-secondary"}`}
                                            onClick={() => updatePreference(item.key, !preferences[item.key])}
                                        >
                                            {preferences[item.key] ? "Enabled" : "Disabled"}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {activeSection === "about" && (
                        <section className="settings-section slide-up">
                            <div className="settings-section-header">
                                <div>
                                    <h2 className="settings-section-title">About</h2>
                                    <p className="settings-section-subtitle">Application health and local environment status.</p>
                                </div>
                            </div>

                            <div className="dashboard-card" style={{ gap: "1rem" }}>
                                <div className="surface-soft" style={{ padding: "1rem 1.1rem" }}>
                                    <div className="text-muted">App Version</div>
                                    <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "0.35rem" }}>FinSight v2.0</div>
                                </div>
                                <div className="surface-soft" style={{ padding: "1rem 1.1rem" }}>
                                    <div className="text-muted">Local Storage Status</div>
                                    <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "0.35rem" }}>{storageStatus}</div>
                                </div>
                                <div className="surface-soft" style={{ padding: "1rem 1.1rem" }}>
                                    <div className="text-muted">Database Status</div>
                                    <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "0.35rem" }}>{databaseStatus}</div>
                                </div>
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
}
