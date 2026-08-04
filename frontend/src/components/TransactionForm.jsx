import { useState } from "react";
import { ingestTransaction } from "../ingestion";

export default function TransactionForm({ onAdd, onSubmit }) {

    const initialState = {

        amount: "",

        type: "expense",

        category: "",

        bank: "",

        description: "",

        reference: "",

        contact: "",

        fundingType: "own",

        date: new Date()
            .toISOString()
            .split("T")[0]

    };

    const [form, setForm] =
        useState(initialState);

    function handleChange(event) {

        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));

    }

    function handleSubmit(event) {

        event.preventDefault();

        if (
            !form.amount ||
            !form.bank ||
            !form.date
        ) {
            return;
        }

        try {

            const transaction = {

                amount: Number(form.amount),

                type: form.type,

                bank: form.bank.trim(),

                category:
                    form.category.trim(),

                description:
                    form.description.trim(),

                reference:
                    form.reference.trim(),

                contact:
                    form.contact.trim(),

                fundingType:
                    form.fundingType,

                date: form.date

            };

            const processed =
                ingestTransaction(transaction);

            if (processed) {

                const submitHandler = onSubmit ?? onAdd;

                submitHandler?.(processed);

            }

            setForm(initialState);

        }

        catch (error) {

            console.error(error);

            alert(error.message);

        }

    }

    return (

        <div className="card">

            <div
                className="form-group"
                style={{
                    marginBottom:
                        "var(--spacing-lg)"
                }}
            >

                <h3>
                    ➕ Add Transaction
                </h3>

                <p className="form-label-hint">

                    Record income or expenses.

                </p>

            </div>

            <form
                className="form"
                onSubmit={handleSubmit}
            >

                <div className="form-row">

                    <div className="form-group">

                        <label className="form-label form-label-required">

                            Amount

                        </label>

                        <input

                            className="input-field"

                            type="number"

                            name="amount"

                            value={form.amount}

                            onChange={handleChange}

                            placeholder="0.00"

                            required

                        />

                    </div>

                    <div className="form-group">

                        <label className="form-label form-label-required">

                            Type

                        </label>

                        <select

                            className="select-field"

                            name="type"

                            value={form.type}

                            onChange={handleChange}

                        >

                            <option value="income">

                                📈 Income

                            </option>

                            <option value="expense">

                                📉 Expense

                            </option>

                        </select>

                    </div>

                </div>

                <div className="form-row">

                    <div className="form-group">

                        <label className="form-label">

                            Category

                        </label>

                        <input

                            className="input-field"

                            name="category"

                            value={form.category}

                            onChange={handleChange}

                            placeholder="Groceries"

                        />

                    </div>

                    <div className="form-group">

                        <label className="form-label form-label-required">

                            Bank / Source

                        </label>

                        <input

                            className="input-field"

                            name="bank"

                            value={form.bank}

                            onChange={handleChange}

                            placeholder="KCB"

                            required

                        />

                    </div>

                </div>

                <div className="form-group">

                    <label className="form-label">

                        Description

                    </label>

                    <input

                        className="input-field"

                        name="description"

                        value={form.description}

                        onChange={handleChange}

                        placeholder="Payment description"

                    />

                </div>

                <div className="form-row">

                    <div className="form-group">

                        <label className="form-label">

                            Reference

                        </label>

                        <input

                            className="input-field"

                            name="reference"

                            value={form.reference}

                            onChange={handleChange}

                            placeholder="Transaction code"

                        />

                    </div>

                    <div className="form-group">

                        <label className="form-label">

                            Contact

                        </label>

                        <input

                            className="input-field"

                            name="contact"

                            value={form.contact}

                            onChange={handleChange}

                            placeholder="Recipient / Sender"

                        />

                    </div>

                </div>

                <div className="form-row">

                    <div className="form-group">

                        <label className="form-label">

                            Funding Type

                        </label>

                        <select

                            className="select-field"

                            name="fundingType"

                            value={form.fundingType}

                            onChange={handleChange}

                        >

                            <option value="own">

                                Own Money

                            </option>

                            <option value="borrowed">

                                Borrowed

                            </option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label className="form-label form-label-required">

                            Date

                        </label>

                        <input

                            className="input-field"

                            type="date"

                            name="date"

                            value={form.date}

                            onChange={handleChange}

                            required

                        />

                    </div>

                </div>

                <button

                    type="submit"

                    className="btn btn-primary btn-block"

                >

                    💾 Save Transaction

                </button>

            </form>

        </div>

    );

}