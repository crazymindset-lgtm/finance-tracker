export default function validator(transaction) {

  if (!transaction.amount) {

    return {

      valid: false,

      reason: "Missing amount"

    }

  }

  if (!transaction.type) {

    return {

      valid: false,

      reason: "Missing transaction type"

    }

  }

  if (!transaction.date) {

    return {

      valid: false,

      reason: "Missing transaction date"

    }

  }

  return {

    valid: true,

    transaction

  }

}