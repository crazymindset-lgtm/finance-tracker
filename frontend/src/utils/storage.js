// ===============================
// LOCAL STORAGE ENGINE
// ===============================

const STORAGE_KEY = "fbd_transactions"


// ---------------------------
// SAVE TRANSACTIONS
// ---------------------------

export function saveTransactions(transactions) {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(transactions)
  )

}


// ---------------------------
// LOAD TRANSACTIONS
// ---------------------------

export function loadTransactions() {

  const stored =
    localStorage.getItem(STORAGE_KEY)

  if (!stored)
    return []

  try {

    return JSON.parse(stored)

  }

  catch {

    return []

  }

}


// ---------------------------
// CLEAR STORAGE
// ---------------------------

export function clearTransactions() {

  localStorage.removeItem(
    STORAGE_KEY
  )

}