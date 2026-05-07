import React from "react";
import "./AerospaceandDefence.css";

const AerospaceandDefence = () => {
  return (
    <>
      <section className="aad-hero">
        <img
          src="/aerospace-defence-banner.jpg"
          className="aad-bg"
          alt=""
        />

        <div className="aad-overlay"></div>

        <div className="aad-content">
          <h1>
            Powering Mission-Critical <br />
            Defence Systems
          </h1>

          <p>
            From avionics validation and system integration to
            manufacturing and sustainment, Zetwerk enables
            defence programs from development to deployment.
          </p>

          <button className="aad-btn">
            Talk to our team →
          </button>
        </div>
      </section>

      <section className="section-b">
        <div className="section-b-container">

          <div className="section-b-left">
            <p className="section-b-subtitle">
              ABOUT US
            </p>

            <h4 className="section-b-title">
              A Full-Stack Aerospace
              <br />
              & Defence Capability
              <br />
              Platform
            </h4>

            <p className="section-b-description">
              Zetwerk brings together deep engineering expertise,
              advanced validation infrastructure and industrial-scale
              manufacturing to support the next generation of aerospace
              and defence programs.
            </p>
          </div>

          <div className="section-b-right">
            <p className="section-b-right-text">
              Through its ecosystem of specialised companies and
              partners, Zetwerk enables:
            </p>

            <ul className="section-b-list">
              <li>Mission systems engineering and integration</li>
              <li>Avionics validation and test infrastructure</li>
              <li>Subsystem development and indigenization</li>
              <li>Precision manufacturing at scale</li>
              <li>Lifecycle sustainment and MRO</li>
            </ul>

            <h4 className="section-b-bottom-text">
              This integrated approach ensures faster execution,
              reduced program risk and long-term operational
              readiness.
            </h4>
          </div>

        </div>
      </section>
      {/* SECTION C */}

    <section className="section-c">
      <div className="section-c-container">

        {/* LEFT SIDE */}

        <div className="section-c-left">

          <p className="section-c-subtitle">
            THE ZETWERK ADVANTAGE
          </p>

          <h3 className="section-c-title">
            Engineering Depth.
            <br />
            Industrial Scale.
            <br />
            Execution
            <br />
            Certainty.
          </h3>

          <p className="section-c-description">
            Zetwerk combines specialised engineering
            capabilities with industrial manufacturing scale
            to support complex defence programs.
          </p>

        </div>

        {/* RIGHT SIDE */}

        <div className="section-c-right">

          {/* ROW 1 */}

          <div className="section-c-row">

            <div className="section-c-logo">
              <img
                src="/aerospace-defence-pinaka.png"
                alt=""
              />
            </div>

            <div className="section-c-content">

              <h4>
                MISSION SYSTEMS ENGINEERING
              </h4>

              <p>
                Design, integration and validation of
                mission-critical avionics and defence
                systems.
              </p>

            </div>

          </div>

          {/* ROW 2 */}

          <div className="section-c-row">

            <div className="section-c-logo">
              <img
                src="/figher-aircraft.png"
                alt=""
              />
            </div>

            <div className="section-c-content">

              <h4>
                ADVANCED RF & ELECTRONIC ECOSYSTEM
              </h4>

              <p>
                High-performance RF components and
                electronic subsystems enabling reliable
                signal performance.
              </p>

            </div>

          </div>

          {/* ROW 3 */}

          <div className="section-c-row section-c-last-row">

            <div className="section-c-logo">
              <img
                src="/zetwerk.svg"
                alt=""
                className="section-c-zetwerk-logo"
              />
            </div>

            <div className="section-c-content">

              <h3>
                INDUSTRIAL MANUFACTURING PLATFORM
              </h3>

              <p>
                Global supplier network, precision
                manufacturing and large-scale program
                execution.
              </p>

            </div>

          </div>

          {/* BOTTOM TEXT */}

          <div className="section-c-bottom-text">
            Together, this enables defence programs to move from
            <span> design to deployment with confidence.</span>
          </div>

        </div>

      </div>
    </section>
    {/* ================= SECTION D ================= */}

    <section className="section-d">

      <div className="section-d-container">

        {/* TOP HEADING */}

        <p className="section-d-subtitle">
          CAPABILITIES
        </p>

        <h2 className="section-d-title">
          END-TO-END DEFENCE CAPABILITY
        </h2>

        {/* GRID */}

        <div className="section-d-grid">

          {/* CARD 1 */}

          <div className="section-d-card">

            <h3>
              Mission Systems
              <br />
              Engineering
            </h3>

            <ul>
              <li>Avionics systems development</li>
              <li>Radar and electronic warfare systems</li>
              <li>
                Mission computers and flight control
                systems
              </li>
            </ul>

          </div>

          {/* CARD 2 */}

          <div className="section-d-card">

            <h3>
              Integration & Validation
            </h3>

            <ul>
              <li>Mission system integration rigs</li>
              <li>Automated test equipment</li>
              <li>Simulation and validation systems</li>
            </ul>

          </div>

          {/* CARD 3 */}

          <div className="section-d-card">

            <h3>
              Subsystems &
              <br />
              Indigenization
            </h3>

            <ul>
              <li>Avionics LRUs and subsystems</li>
              <li>Legacy platform upgrades</li>
              <li>Obsolescence management</li>
            </ul>

          </div>

          {/* CARD 4 */}

          <div className="section-d-card">

            <h3>
              Manufacturing &
              <br />
              Industrialisation
            </h3>

            <ul>
              <li>Precision manufacturing</li>
              <li>Electronics assembly and integration</li>
              <li>Supply chain orchestration</li>
            </ul>

          </div>

          {/* CARD 5 */}

          <div className="section-d-card">

            <h3>
              Sustainment & MRO
            </h3>

            <ul>
              <li>LRU repair and overhaul</li>
              <li>Engine and subsystem maintenance</li>
              <li>Lifecycle support</li>
            </ul>

          </div>

        </div>

      </div>

    </section>
    {/* ================= SECTION E ================= */}

    <section className="section-e">

      <div className="section-e-container">

        {/* TITLE */}

        <h4 className="section-e-title">
          Supporting Critical Aerospace &
          <br />
          Defence Programs
        </h4>

        {/* GRID */}

        <div className="section-e-grid">

          {/* CARD 1 */}

          <div className="section-e-card">

            <img
              src="/aircraft-icon.png"
              alt=""
              className="section-e-icon"
            />

            <h3>
              Aircraft Platforms
            </h3>

            <ul>
              <li>
                Indigenization and sustainment of
                critical subsystems
              </li>
            </ul>

          </div>

          {/* CARD 2 */}

          <div className="section-e-card">

            <img
              src="/target-icon.png"
              alt=""
              className="section-e-icon"
            />

            <h3>
              Strategic Systems
            </h3>

            <ul>
              <li>AEW&C mission systems</li>
              <li>Missile testing and validation</li>
              <li>
                Radar and electronic warfare
                systems
              </li>
            </ul>

          </div>

          {/* CARD 3 */}

          <div className="section-e-card">

            <img
              src="/engineering-icon.png"
              alt=""
              className="section-e-icon"
            />

            <h3>
              Space & Strategic
              <br />
              Engineering
            </h3>

            <ul>
              <li>
                Cryogenic propulsion testing
                systems
              </li>
            </ul>

          </div>

        </div>

      </div>

    </section>
    {/* ================= SECTION F ================= */}

    <section className="section-f">

      <div className="section-f-container">

        {/* LEFT IMAGE */}

        <div className="section-f-left">

          <img
            src="/ad-footer-img.jpg"
            alt=""
            className="section-f-main-img"
          />

        </div>

        {/* RIGHT CONTENT */}

        <div className="section-f-right">

          {/* CUSTOMERS */}

          <div className="section-f-top">

            <h4 className="section-f-title">
              Customers
            </h4>

            <div className="section-f-logo-row">

              <img
                src="/drdo.svg"
                alt=""
                className="section-f-logo drdo-logo"
              />

              <img
                src="/A.svg"
                alt=""
                className="section-f-logo"
              />

            </div>

          </div>

          {/* LINE */}

          <div className="section-f-line"></div>

          {/* CERTIFICATIONS */}

          <div className="section-f-bottom">

            <h4 className="section-f-title">
              Certifications
            </h4>

            <div className="section-f-certification-row">

              <img
                src="/C.svg"
                alt=""
                className="section-f-certification-logo"
              />

              <img
                src="/D.svg"
                alt=""
                className="section-f-certification-logo"
              />

              <img
                src="/F.svg"
                alt=""
                className="section-f-certification-logo"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
    </>
  );
};

export default AerospaceandDefence;