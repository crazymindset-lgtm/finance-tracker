// ===========================================================
// FINANCIAL ANALYTICS ENGINE
// Finance Behavior Dashboard
// ===========================================================

export function analyzeFinancialData(transactions = []) {

    let totalIncome = 0;
    let totalExpense = 0;
    let borrowedTotal = 0;

    const categoryTotals = {};
    const monthlyTotals = {};
    const bankTotals = {};
    const borrowedBreakdown = [];

    transactions.forEach((tx) => {

        const amount = Number(tx.amount || 0);
        const type = (tx.type || "").toLowerCase();
        const isIncome = type === "income";
        const isExpense = type === "expense";
        const isBorrowed =
            tx.fundingType === "borrowed" || tx.borrowed === true;

        if (isIncome) {
            totalIncome += amount;
        } else if (isExpense) {
            totalExpense += amount;
        }

        if (isBorrowed && isExpense) {
            borrowedTotal += amount;
            const borrowedSource = tx.paymentMethod || tx.fundingType || tx.bank || "Unknown";
            const existing = borrowedBreakdown.find(
                (entry) => entry.name === borrowedSource
            );

            if (existing) {
                existing.value += amount;
            } else {
                borrowedBreakdown.push({
                    name: borrowedSource,
                    value: amount,
                });
            }
        }

        if (isExpense) {
            const category = tx.category || "Uncategorized";
            categoryTotals[category] =
                (categoryTotals[category] || 0) + amount;

            const bank = tx.bank || "Unknown";
            bankTotals[bank] =
                (bankTotals[bank] || 0) + amount;

            const date = tx.date ? new Date(tx.date) : new Date();
            const month = date.toLocaleString("default", { month: "short" });
            monthlyTotals[month] =
                (monthlyTotals[month] || 0) + amount;
        }

    });

    const netCashFlow = totalIncome - totalExpense;

    const breakdown = Object.entries(categoryTotals).map(
        ([name, value]) => ({ name, value })
    );

    const trends = Object.entries(monthlyTotals)
        .sort((a, b) => {
            const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            return months.indexOf(a[0]) - months.indexOf(b[0]);
        })
        .map(([month, amount]) => ({ month, amount }));

    let topCategory = { name: "Unknown", value: 0 };

    breakdown.forEach((item) => {
        if (item.value > topCategory.value) {
            topCategory = item;
        }
    });

    let primaryBank = { name: "Unknown", value: 0 };

    Object.entries(bankTotals).forEach(([name, value]) => {
        if (value > primaryBank.value) {
            primaryBank = { name, value };
        }
    });

    let health = 100;

    if (totalExpense > totalIncome) {
        health -= 30;
    }

    if (borrowedTotal > 0) {
        health -= 20;
    }

    if (health < 0) {
        health = 0;
    }

    return {
        cashFlow: {
            totalIncome,
            totalExpense,
            netCashFlow,
        },
        borrowed: {
            totalAmount: borrowedTotal,
            breakdown: borrowedBreakdown,
        },
        breakdown,
        trends,
        category: topCategory,
        bank: primaryBank,
        health,
        overdraft: borrowedTotal,
    };
}