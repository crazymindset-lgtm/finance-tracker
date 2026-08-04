export function analyzeIncomeBehavior(transactions = []) {

    const income = transactions.filter(
        tx => tx.type === "income"
    );

    const totalIncome = income.reduce(
        (sum, tx) => sum + Number(tx.amount || 0),
        0
    );

    const sources = {};

    income.forEach(tx => {

        const source = tx.bank || "Unknown";

        sources[source] =
            (sources[source] || 0) +
            Number(tx.amount);

    });

    return {

        totalIncome,

        incomeCount: income.length,

        averageIncome:

            income.length

                ? totalIncome / income.length

                : 0,

        incomeSources: sources

    };

}