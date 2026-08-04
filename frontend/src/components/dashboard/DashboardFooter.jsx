// ===========================================================
// DASHBOARD FOOTER
// Finance Behavior Dashboard
// ===========================================================

import React from "react";

export default function DashboardFooter() {

    return (

        <footer className="dashboard-footer">

            <div className="dashboard-footer-content">

                <div>

                    <strong>

                        Finance Behavior Dashboard

                    </strong>

                    <p>

                        Financial Intelligence Platform

                    </p>

                </div>

                <div>

                    <small>

                        Version 2.0

                    </small>

                </div>

                <div>

                    <small>

                        © {new Date().getFullYear()} All Rights Reserved

                    </small>

                </div>

            </div>

        </footer>

    );

}