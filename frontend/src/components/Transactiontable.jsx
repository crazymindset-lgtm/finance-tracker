export default function TransactionTable({ transactions = [] }) {

    function formatDate(date) {

        if (!date) return "-";

        const parsed = new Date(date);

        return isNaN(parsed)
            ? "-"
            : parsed.toLocaleDateString();

    }

    function formatAmount(amount) {

        return Number(amount || 0).toLocaleString();

    }

    return (

        <div className="card" style={{ marginTop: "20px" }}>

            <h3>💳 Transactions</h3>

            <table
                width="100%"
                style={{
                    marginTop: "10px",
                    color: "white"
                }}
            >

                <thead>

                    <tr
                        style={{
                            textAlign: "left",
                            opacity: 0.7
                        }}
                    >
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Bank</th>
                        <th>Category</th>
                        <th>Contact</th>
                        <th>Date</th>
                    </tr>

                </thead>

                <tbody>

                    {transactions.length === 0 ? (

                        <tr>

                            <td
                                colSpan={6}
                                className="muted"
                            >
                                No transactions yet
                            </td>

                        </tr>

                    ) : (

                        transactions.map((t, index) => (

                            <tr

                                key={
                                    t.id ??
                                    `${t.date}-${t.amount}-${t.bank}-${index}`
                                }

                                style={{
                                    borderTop:
                                        "1px solid rgba(255,255,255,0.1)"
                                }}

                            >

                                <td
                                    style={{
                                        color:
                                            t.type === "income"
                                                ? "#22c55e"
                                                : "#ef4444"
                                    }}
                                >
                                    {t.type === "income"
                                        ? "+"
                                        : "-"}{" "}
                                    KES {formatAmount(t.amount)}
                                </td>

                                <td>{t.type ?? "-"}</td>

                                <td>{t.bank ?? "-"}</td>

                                <td>{t.category ?? "-"}</td>

                                <td>{t.contact ?? "-"}</td>

                                <td>{formatDate(t.date)}</td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}