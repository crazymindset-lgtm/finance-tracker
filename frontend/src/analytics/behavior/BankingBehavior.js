export function analyzeBankingBehavior(transactions = []) {

    const banks = {};

    transactions.forEach(tx => {

        const bank = tx.bank || "Unknown";

        banks[bank] = (banks[bank] || 0) + 1;

    });

    const primaryBank =
        Object.entries(banks)
            .sort((a, b) => b[1] - a[1])[0];

    return {

        bankUsage: banks,

        primaryBank:

            primaryBank?.[0] || "Unknown"

    };

}