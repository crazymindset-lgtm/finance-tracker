import prisma from "../prisma/client.js"

// CREATE transaction
export const addTransaction = async (req, res) => {
  try {
    const transaction = await prisma.transaction.create({
      data: req.body
    })

    res.json(transaction)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// GET all transactions
export const getTransactions = async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { date: "desc" }
    })

    res.json(transactions)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}