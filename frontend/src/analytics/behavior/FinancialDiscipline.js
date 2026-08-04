export function analyzeFinancialDiscipline(transactions = []) {

    let score = 100;

    const expense =
        transactions
            .filter(tx => tx.type === "expense")
            .reduce(
                (s, t) => s + Number(t.amount),
                0
            );

    const income =
        transactions
            .filter(tx => tx.type === "income")
            .reduce(
                (s, t) => s + Number(t.amount),
                0
            );

    if (expense > income)
        score -= 35;

    if (transactions.length < 5)
        score -= 10;

    if (score < 0)
        score = 0;

    let status = "Excellent";

    if (score < 80)
        status = "Good";

    if (score < 60)
        status = "Average";

    if (score < 40)
        status = "Poor";

    return {

        score,

        status

    };

}