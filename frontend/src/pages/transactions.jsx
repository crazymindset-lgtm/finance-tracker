import React, { useMemo, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import { useTransactionsContext } from "../contexts/TransactionsContext";

export default function Transactions() {
	const { transactions, setTransactions } = useTransactionsContext();
	const [search, setSearch] = useState("");

	const filtered = useMemo(() => {
		if (!search.trim()) return transactions;
		const k = search.toLowerCase();
		return transactions.filter((t) => JSON.stringify(t).toLowerCase().includes(k));
	}, [transactions, search]);

	function addTransaction(tx) {
		setTransactions((prev) => [...prev, tx]);
	}

	return (
		<div className="transactions-page">

			<div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>

				<div style={{ flex: 1 }}>
					<TransactionForm onAdd={addTransaction} />
				</div>

				<div style={{ flex: 2 }}>

					<div className="card" style={{ marginBottom: "1rem" }}>
						<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
							<h3>💳 Transactions</h3>
							<input
								className="input-field"
								placeholder="Search transactions"
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								style={{ maxWidth: 240 }}
							/>
						</div>
					</div>

					<TransactionTable transactions={filtered} />

				</div>

			</div>

		</div>
	);

}
