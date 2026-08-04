import rules from "./rules"

export function categorizeTransaction(transaction) {

    if (
        transaction.category &&
        transaction.category.trim() !== ""
    ) {

        return transaction

    }

    const searchableText = [

        transaction.bank,

        transaction.source,

        transaction.description,

        transaction.reference

    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()

    let bestCategory = "Other"

    let bestScore = 0

    for (const rule of rules) {

        let score = 0

        for (const keyword of rule.keywords) {

            if (
                searchableText.includes(
                    keyword.word.toLowerCase()
                )
            ) {

                score += keyword.weight

            }

        }

        if (score > bestScore) {

            bestScore = score

            bestCategory = rule.category

        }

    }

    return {

        ...transaction,

        category: bestCategory,

        categoryConfidence: bestScore

    }

}