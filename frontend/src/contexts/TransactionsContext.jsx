import React, { createContext, useContext } from "react";
import useTransactions from "../hooks/useTransactions";

const TransactionsContext = createContext(null);

export function TransactionsProvider({ children }) {
    const [transactions, setTransactions] = useTransactions();

    return (
        <TransactionsContext.Provider value={{ transactions, setTransactions }}>
            {children}
        </TransactionsContext.Provider>
    );
}

export function useTransactionsContext() {
    const ctx = useContext(TransactionsContext);
    if (!ctx) throw new Error("useTransactionsContext must be used within TransactionsProvider");
    return ctx;
}

export default TransactionsContext;
