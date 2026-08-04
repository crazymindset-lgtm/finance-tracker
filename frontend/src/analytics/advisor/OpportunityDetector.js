export function detectOpportunities(behavior) {

    const opportunities = [];

    if (
        behavior.income.totalIncome >
        behavior.spending.totalSpent
    ) {
        opportunities.push(
            "You have a positive cash flow. Consider investing or increasing savings."
        );
    }

    if (
        behavior.merchant.favouriteMerchant !== "None"
    ) {
        opportunities.push(
            `Look for loyalty programs or discounts at ${behavior.merchant.favouriteMerchant}.`
        );
    }

    return opportunities;

}