export function analyzeSpending(transactions) {

    const expenses = transactions.filter(
        t => t.type === "expense"
    )

    const categoryTotals = {}

    for (const transaction of expenses) {

        const category =
            transaction.category || "Other"

        categoryTotals[category] =
            (categoryTotals[category] || 0)
            + Number(transaction.amount)

    }

    const rankedCategories =
        Object.entries(categoryTotals)
            .sort(
                (a, b) => b[1] - a[1]
            )

    return {

        categoryTotals,

        rankedCategories,

        largestCategory:
            rankedCategories[0]?.[0] || null,

        largestCategorySpend:
            rankedCategories[0]?.[1] || 0

    }

}