export function validateTransaction(transaction) {

    if (!transaction.amount)
        return {
            valid: false,
            message: "Amount missing"
        }

    if (!transaction.date)
        return {
            valid: false,
            message: "Date missing"
        }

    if (!transaction.bank)
        return {
            valid: false,
            message: "Source missing"
        }

    return {
        valid: true,
        transaction
    }

}