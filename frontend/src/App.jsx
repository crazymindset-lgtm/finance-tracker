import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Analytics from "./pages/Analytics";
import Timeline from "./pages/Timeline";
import Settings from "./pages/Settings";
import Insights from "./pages/Insights";
import Savings from "./pages/Savings";
import Reports from "./pages/Reports";

import { TransactionsProvider } from "./contexts/TransactionsContext";

export default function App() {

    return (

        <BrowserRouter>

            <TransactionsProvider>

                <div className="app-layout">

                    <Sidebar />

                    <div className="main-content">

                        <Navbar />

                        <main className="page-content">

                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/transactions" element={<Transactions />} />
                                <Route path="/analytics" element={<Analytics />} />
                                <Route path="/timeline" element={<Timeline />} />
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/insights" element={<Insights />} />
                                <Route path="/savings" element={<Savings />} />
                                <Route path="/reports" element={<Reports />} />
                            </Routes>

                        </main>

                    </div>

                </div>

            </TransactionsProvider>

        </BrowserRouter>

    );

}