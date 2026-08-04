export function analyzeSpendingBehavior(transactions = []) {

    const expenses = transactions.filter(
        tx => tx.type === "expense"
    );

    const totalSpent = expenses.reduce(
        (sum, tx) => sum + Number(tx.amount || 0),
        0
    );

    const categoryTotals = {};

    expenses.forEach(tx => {

        const category = tx.category || "Uncategorized";

        categoryTotals[category] =
            (categoryTotals[category] || 0) +
            Number(tx.amount);

    });

    const sortedCategories =
        Object.entries(categoryTotals)
            .sort((a, b) => b[1] - a[1]);

    return {

        totalSpent,

        expenseCount: expenses.length,

        topCategory:
            sortedCategories[0]?.[0] || "None",

        categoryTotals,

        averageExpense:

            expenses.length

                ? totalSpent / expenses.length

                : 0

    };

}