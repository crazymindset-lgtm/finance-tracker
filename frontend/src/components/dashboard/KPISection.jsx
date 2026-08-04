import React from "react";
import KPICard from "../KPICard";

export default function KPISection({ statistics }) {
    return (

        <section className="dashboard-overview">

            {statistics.map((item) => (

                <KPICard
                    key={item.title}
                    title={item.title}
                    value={item.value}
                    icon={item.icon}
                    color={item.color}
                />

            ))}

        </section>

    );
}