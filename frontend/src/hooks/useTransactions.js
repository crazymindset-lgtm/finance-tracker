import { useEffect, useState } from "react"

import {

loadTransactions,

saveTransactions

}

from "../utils/storage"

export default function useTransactions() {

const [transactions,setTransactions]=
useState(loadTransactions())

useEffect(()=>{

saveTransactions(transactions)

},[transactions])

return [

transactions,

setTransactions

]

}