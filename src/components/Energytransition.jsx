import React from "react";
import "./Energytransition.css";
const Energytransition = () => {
  return (
    <>
{/* ================= ENERGY SECTION A ================= */}

    <section className="energy-hero">

    {/* BACKGROUND IMAGE */}

    <img
        src="/energy-transition-banner.jpg"
        alt=""
        className="energy-hero-bg"
    />

    {/* DARK OVERLAY */}

    <div className="energy-hero-overlay"></div>

    {/* CONTENT */}

    <div className="energy-hero-content">

        <h1>
        Full-Stack Energy. Delivered
        <br />
        End To End.
        </h1>

        <p>
        From solar and wind to EV charging and power infrastructure,
        Zetwerk delivers integrated solutions with execution
        certainty—at scale.
        </p>

        <button className="energy-hero-btn">
        Talk to our team
        <span>→</span>
        </button>

    </div>

    </section>
    {/* ================= ENERGY SECTION B ================= */}

        <section className="energy-section-b">

        <div className="energy-section-b-container">

            {/* TOP MENU */}

            <div className="energy-section-b-menu">

            <div className="energy-section-b-menu-item active">
                OVERVIEW
            </div>

            <div className="energy-section-b-menu-item">
                PRODUCTS
            </div>

            <div className="energy-section-b-menu-item">
                KEY STRENGTHS & COMPETITIVE ADVANTAGE
            </div>

            <div className="energy-section-b-menu-item">
                CUSTOMER
            </div>

            </div>

            {/* BORDER */}

            <div className="energy-section-b-line"></div>

            {/* CONTENT */}

            <div className="energy-section-b-content">

            <h2>
                The Energy Transition Business Unit is dedicated
                to driving the global shift towards renewable energy.
            </h2>

            <p>
                With a strong presence in solar, wind, energy storage,
                and EV infrastructure, we deliver innovative and
                high-quality solutions for a sustainable future.
                Our expertise spans across manufacturing, supply chain
                management, and turnkey project execution, ensuring
                seamless integration of renewable energy solutions
                worldwide.
            </p>

            </div>

        </div>

        </section>
   
    </>
  );
};
export default Energytransition;
