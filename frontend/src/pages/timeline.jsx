import React, { useMemo, useState } from "react";
import { analyzeFinancialData } from "../analytics/financialAnalytics";
import { useTransactionsContext } from "../contexts/TransactionsContext";

function formatCurrency(value, currency = "USD") {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(value || 0);
}

function formatDateLabel(value) {
    if (!value) return "Unknown";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Unknown";

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function formatDayLabel(value) {
    if (!value) return "Unknown";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Unknown";

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}

export default function Timeline() {
    const { transactions } = useTransactionsContext();
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const analytics = useMemo(() => analyzeFinancialData(transactions), [transactions]);

    const filteredTransactions = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return transactions.filter((transaction) => {
            const matchesSearch = !keyword || JSON.stringify(transaction).toLowerCase().includes(keyword);
            const type = (transaction.type || "").toLowerCase();
            const matchesFilter = filter === "all" || type === filter;
            return matchesSearch && matchesFilter;
        });
    }, [filter, search, transactions]);

    const orderedTransactions = useMemo(() => {
        return [...filteredTransactions].sort((left, right) => {
            const leftDate = new Date(left.date || left.createdAt || 0).getTime();
            const rightDate = new Date(right.date || right.createdAt || 0).getTime();
            return rightDate - leftDate;
        });
    }, [filteredTransactions]);

    const dailyGroups = useMemo(() => {
        return orderedTransactions.reduce((groups, transaction) => {
            const key = transaction.date || transaction.createdAt || "Unknown";
            const dayLabel = formatDateLabel(key);
            if (!groups[dayLabel]) groups[dayLabel] = [];
            groups[dayLabel].push(transaction);
            return groups;
        }, {});
    }, [orderedTransactions]);

    const monthlyGroups = useMemo(() => {
        return orderedTransactions.reduce((groups, transaction) => {
            const key = transaction.date || transaction.createdAt || "Unknown";
            const monthLabel = new Date(key).toLocaleDateString("en-US", { month: "long", year: "numeric" });
            if (!groups[monthLabel]) groups[monthLabel] = [];
            groups[monthLabel].push(transaction);
            return groups;
        }, {});
    }, [orderedTransactions]);

    const milestones = useMemo(() => {
        if (!orderedTransactions.length) {
            return [];
        }

        const incomeEntries = orderedTransactions.filter((item) => (item.type || "").toLowerCase() === "income");
        const expenseEntries = orderedTransactions.filter((item) => (item.type || "").toLowerCase() === "expense");
        const biggestExpense = [...expenseEntries].sort((left, right) => Number(right.amount || 0) - Number(left.amount || 0))[0];
        const biggestIncome = [...incomeEntries].sort((left, right) => Number(right.amount || 0) - Number(left.amount || 0))[0];
        const highestSpendingDay = [...orderedTransactions].sort((left, right) => {
            const leftTotal = Number(left.amount || 0);
            const rightTotal = Number(right.amount || 0);
            return rightTotal - leftTotal;
        })[0];

        return [
            {
                title: "Highest spending day",
                value: highestSpendingDay ? formatDayLabel(highestSpendingDay.date || highestSpendingDay.createdAt) : "None",
                description: highestSpendingDay ? `${formatCurrency(highestSpendingDay.amount || 0, "USD")} · ${highestSpendingDay.category || "Activity"}` : "No activity yet",
            },
            {
                title: "Highest income day",
                value: biggestIncome ? formatDayLabel(biggestIncome.date || biggestIncome.createdAt) : "None",
                description: biggestIncome ? `${formatCurrency(biggestIncome.amount || 0, "USD")} · ${biggestIncome.category || "Income"}` : "No income entry yet",
            },
            {
                title: "First transaction",
                value: orderedTransactions[orderedTransactions.length - 1] ? formatDateLabel(orderedTransactions[orderedTransactions.length - 1].date || orderedTransactions[orderedTransactions.length - 1].createdAt) : "None",
                description: orderedTransactions[orderedTransactions.length - 1] ? `${orderedTransactions[orderedTransactions.length - 1].category || "Activity"} · ${orderedTransactions[orderedTransactions.length - 1].type || "entry"}` : "No activities found",
            },
            {
                title: "Largest expense",
                value: biggestExpense ? formatCurrency(biggestExpense.amount || 0, "USD") : "None",
                description: biggestExpense ? `${biggestExpense.category || "Expense"} · ${biggestExpense.bank || "N/A"}` : "No expense data yet",
            },
            {
                title: "Most recent income",
                value: biggestIncome ? formatDateLabel(biggestIncome.date || biggestIncome.createdAt) : "None",
                description: biggestIncome ? `${formatCurrency(biggestIncome.amount || 0, "USD")} · ${biggestIncome.bank || "N/A"}` : "No recent income",
            },
        ];
    }, [orderedTransactions]);

    const incomeEvents = orderedTransactions.filter((item) => (item.type || "").toLowerCase() === "income");
    const expenseEvents = orderedTransactions.filter((item) => (item.type || "").toLowerCase() === "expense");
    const borrowedEvents = orderedTransactions.filter((item) => item.borrowed || item.fundingType === "borrowed");
    const salaryEvents = orderedTransactions.filter((item) => /salary/i.test(item.category || "") || /salary/i.test(item.contact || ""));
    const loanEvents = orderedTransactions.filter((item) => /fuliza|loan|borrow/i.test(`${item.category || ""} ${item.contact || ""}`));

    return (
        <div className="settings-page fade-in">
            <div className="settings-header">
                <div className="settings-header-left">
                    <h1 className="settings-title">Timeline</h1>
                    <p className="settings-subtitle">
                        Follow your financial activity in a clean chronological view with milestones, monthly context, and event highlights.
                    </p>
                </div>

                <div className="settings-header-right">
                    <input
                        className="input"
                        placeholder="Search timeline"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        style={{ minWidth: 220 }}
                    />
                    <select className="input" value={filter} onChange={(event) => setFilter(event.target.value)} style={{ minWidth: 180 }}>
                        <option value="all">All activity</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
            </div>

            <div className="settings-overview">
                {[
                    { title: "Net flow", value: formatCurrency(analytics?.cashFlow?.netCashFlow || 0, "USD"), description: "Current position", icon: "💸" },
                    { title: "Income", value: formatCurrency(analytics?.cashFlow?.totalIncome || 0, "USD"), description: "Income events", icon: "📥" },
                    { title: "Expenses", value: formatCurrency(analytics?.cashFlow?.totalExpense || 0, "USD"), description: "Expense events", icon: "📤" },
                    { title: "Borrowed", value: formatCurrency(analytics?.borrowed?.totalAmount || 0, "USD"), description: "Borrowed spending", icon: "🏦" },
                ].map((item) => (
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

            <section className="settings-section slide-up">
                <div className="settings-section-header">
                    <div>
                        <h2 className="settings-section-title">Milestones</h2>
                        <p className="settings-section-subtitle">Key moments and turning points in the financial timeline.</p>
                    </div>
                </div>

                <div className="settings-overview">
                    {milestones.map((item) => (
                        <div key={item.title} className="dashboard-card">
                            <div className="settings-summary-title">{item.title}</div>
                            <div className="settings-summary-value" style={{ fontSize: "1.1rem", marginTop: "0.4rem" }}>{item.value}</div>
                            <div className="settings-summary-desc" style={{ marginTop: "0.5rem" }}>{item.description}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="settings-section slide-up">
                <div className="settings-section-header">
                    <div>
                        <h2 className="settings-section-title">Daily activity</h2>
                        <p className="settings-section-subtitle">Transactions grouped by day for a quick pulse check.</p>
                    </div>
                </div>

                <div className="dashboard-card" style={{ gap: "1rem" }}>
                    {Object.entries(dailyGroups).length === 0 ? (
                        <div className="dashboard-empty-state">
                            <p>No daily activity found.</p>
                            <small>Try adjusting your search or filter.</small>
                        </div>
                    ) : (
                        Object.entries(dailyGroups).slice(0, 6).map(([day, items]) => (
                            <div key={day} className="surface-soft" style={{ padding: "1rem 1.1rem" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                                    <strong>{day}</strong>
                                    <span className="text-muted">{items.length} item(s)</span>
                                </div>
                                <div style={{ display: "grid", gap: "0.6rem" }}>
                                    {items.map((item) => (
                                        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{item.category || item.bank || "Activity"}</div>
                                                <div className="text-muted" style={{ fontSize: "0.9rem" }}>{item.type || "entry"}</div>
                                            </div>
                                            <div style={{ textAlign: "right" }}>
                                                <div>{formatCurrency(item.amount || 0, "USD")}</div>
                                                <div className="text-muted" style={{ fontSize: "0.85rem" }}>{item.bank || "N/A"}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <section className="settings-section slide-up">
                <div className="settings-section-header">
                    <div>
                        <h2 className="settings-section-title">Monthly view</h2>
                        <p className="settings-section-subtitle">High-level monthly grouping for trends and planning.</p>
                    </div>
                </div>

                <div className="dashboard-card" style={{ gap: "1rem" }}>
                    {Object.entries(monthlyGroups).length === 0 ? (
                        <div className="dashboard-empty-state">
                            <p>No monthly data found.</p>
                            <small>Continue adding transactions to build a richer history.</small>
                        </div>
                    ) : (
                        Object.entries(monthlyGroups).slice(0, 6).map(([month, items]) => (
                            <div key={month} className="surface-soft" style={{ padding: "1rem 1.1rem" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.7rem" }}>
                                    <strong>{month}</strong>
                                    <span className="text-muted">{items.length} activity points</span>
                                </div>
                                <div style={{ color: "var(--text-secondary)" }}>
                                    {items.slice(0, 3).map((item) => (
                                        <div key={item.id} style={{ marginBottom: "0.35rem" }}>
                                            {formatDayLabel(item.date || item.createdAt)} • {formatCurrency(item.amount || 0, "USD")} • {item.category || "Activity"}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            <section className="settings-section slide-up">
                <div className="settings-section-header">
                    <div>
                        <h2 className="settings-section-title">Event highlights</h2>
                        <p className="settings-section-subtitle">Income, expense, borrowed, salary, and loan usage moments.</p>
                    </div>
                </div>

                <div className="settings-overview">
                    {[
                        { title: "Income events", items: incomeEvents },
                        { title: "Expense events", items: expenseEvents },
                        { title: "Borrowed spending", items: borrowedEvents },
                        { title: "Salary received", items: salaryEvents },
                        { title: "Loan/Fuliza usage", items: loanEvents },
                    ].map((group) => (
                        <div key={group.title} className="dashboard-card">
                            <div className="settings-summary-title">{group.title}</div>
                            <div style={{ display: "grid", gap: "0.7rem", marginTop: "0.8rem" }}>
                                {group.items.length === 0 ? (
                                    <div className="text-muted">No matching events.</div>
                                ) : (
                                    group.items.slice(0, 3).map((item) => (
                                        <div key={item.id} className="surface-soft" style={{ padding: "0.8rem 0.9rem" }}>
                                            <div style={{ fontWeight: 600 }}>{item.category || item.bank || "Activity"}</div>
                                            <div className="text-muted" style={{ marginTop: "0.2rem" }}>{formatDateLabel(item.date || item.createdAt)} • {formatCurrency(item.amount || 0, "USD")}</div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
