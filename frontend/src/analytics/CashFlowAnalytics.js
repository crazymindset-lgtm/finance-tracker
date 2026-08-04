export function analyzeCashFlow(transactions) {

    const income = transactions.filter(
        t => t.type === "income"
    )

    const expenses = transactions.filter(
        t => t.type === "expense"
    )

    const totalIncome = income.reduce(
        (sum, t) => sum + Number(t.amount),
        0
    )

    const totalExpense = expenses.reduce(
        (sum, t) => sum + Number(t.amount),
        0
    )

    const netCashFlow =
        totalIncome - totalExpense

    let runningBalance = 0

    let highestBalance = 0

    let lowestBalance = 0

    for (const transaction of transactions) {

        if (transaction.type === "income") {

            runningBalance += Number(transaction.amount)

        } else {

            runningBalance -= Number(transaction.amount)

        }

        highestBalance =
            Math.max(highestBalance, runningBalance)

        lowestBalance =
            Math.min(lowestBalance, runningBalance)

    }

    return {

        totalIncome,

        totalExpense,

        netCashFlow,

        highestBalance,

        lowestBalance,

        cashFlowDirection:
            netCashFlow >= 0
                ? "Positive"
                : "Negative"

    }

}