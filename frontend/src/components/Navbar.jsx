export default function Navbar() {
    return (
        <header className="navbar">

            <div className="navbar-container">

                {/* LEFT */}

                <div className="navbar-left">

                    <button
                        className="navbar-menu-toggle"
                        title="Toggle Sidebar"
                    >
                        ☰
                    </button>

                    <div className="navbar-brand">

                        <div className="navbar-brand-icon">
                            💰
                        </div>

                        <div className="navbar-brand-text">

                            <div className="navbar-brand-title">
                                Finance Behavior Dashboard
                            </div>

                            <div className="navbar-brand-subtitle">
                                Smart Financial Intelligence
                            </div>

                        </div>

                    </div>

                </div>

                {/* CENTER */}

                <div className="navbar-center">

                    <div className="navbar-search">

                        <div className="navbar-search-wrapper">

                            <span className="navbar-search-icon">
                                🔍
                            </span>

                            <input
                                className="navbar-search-input"
                                type="text"
                                placeholder="Search transactions, categories, banks..."
                            />

                        </div>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="navbar-right">

                    <div className="navbar-actions">

                        <button className="navbar-action">

                            <span className="navbar-action-icon">
                                🔔
                            </span>

                            <span className="navbar-badge">
                                3
                            </span>

                        </button>

                        <button className="navbar-action">

                            <span className="navbar-action-icon">
                                💬
                            </span>

                        </button>

                        <button className="navbar-action">

                            <span className="navbar-action-icon">
                                ⚙️
                            </span>

                        </button>

                    </div>

                    <div className="navbar-divider"></div>

                    <div className="navbar-profile">

                        <div className="navbar-avatar">
                            U
                        </div>

                        <div className="navbar-user">

                            <div className="navbar-user-name">
                                User Account
                            </div>

                            <div className="navbar-user-role">
                                Premium
                            </div>

                        </div>

                        <div className="navbar-profile-arrow">
                            ▼
                        </div>

                    </div>

                </div>

            </div>

        </header>
    );
}