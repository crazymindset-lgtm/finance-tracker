export function generateRecommendations(behavior) {

    const recommendations = [];

    if (
        behavior.discipline.score < 60
    ) {
        recommendations.push(
            "Reduce unnecessary spending to improve your financial discipline."
        );
    }

    if (
        behavior.borrowing.totalBorrowed > 0
    ) {
        recommendations.push(
            "Prioritize clearing borrowed funds before increasing discretionary spending."
        );
    }

    if (
        behavior.spending.averageExpense > 5000
    ) {
        recommendations.push(
            "Review your largest expenses for possible savings."
        );
    }

    return recommendations;

}