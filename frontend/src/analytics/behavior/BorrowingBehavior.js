export function analyzeBorrowingBehavior(transactions = []) {

    const borrowed = transactions.filter(tx => {

        const bank =
            (tx.bank || "").toLowerCase();

        return (

            bank.includes("fuliza") ||

            bank.includes("okoa") ||

            bank.includes("loan") ||

            bank.includes("credit")

        );

    });

    const totalBorrowed =
        borrowed.reduce(

            (sum, tx) =>

                sum + Number(tx.amount),

            0

        );

    return {

        borrowed,

        borrowedCount:

            borrowed.length,

        totalBorrowed

    };

}