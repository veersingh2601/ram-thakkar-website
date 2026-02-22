import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  { number: 24, suffix: "+", label: "Years in Business" },
  { number: 550, suffix: "+", label: "Clients" },
  { number: 15, suffix: "+", label: "Market Sectors Served" },
  { number: 700, suffix: "+", label: "Companies Registered" },
  { number: 550, suffix: "+", label: "Client Retainer Services" },
];

const CompanyFacts = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      style={{
        background: "#0f172a",
        padding: "60px 20px",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>
        <span style={{ color: "#f97316" }}>Company</span>Facts
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "30px",
        }}
      >
        {stats.map((stat, index) => (
          <div key={index}>
            <h1 style={{ fontSize: "36px", fontWeight: "bold" }}>
              {inView && (
                <CountUp
                  end={stat.number}
                  duration={2}
                  separator=","
                />
              )}
              {stat.suffix}
            </h1>
            <p style={{ opacity: 0.8 }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompanyFacts;