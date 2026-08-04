import { saveTransactions } from "../utils/storage"

export default function storageEngine(transactions) {

  saveTransactions(transactions)

}