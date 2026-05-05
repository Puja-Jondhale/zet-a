import React, { useState, useEffect, useRef } from "react";
import "./Electronics.css";

const Electronics = () => {
  const [showSectionB, setShowSectionB] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowSectionB(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="electronics-hero">
        <div className="hero-bg"></div>
        <div className="overlay"></div>

        <div className="hero-content">
          <h3>
            From Prototype To Podium: Your Partner <br />
            In Electronics Manufacturing.
          </h3>

          <p>Built for speed, quality, and scale.</p>

          <button className="hero-btn">
            Talk to our Team →
          </button>
        </div>
      </section>

      {/* ================= SECTION B ================= */}
      <section className="section-b" ref={sectionRef}>
        
        {showSectionB && (
          <>
            {/* 1️⃣ TABS */}
            <div className="tabs-container fade-in">
              <div className="tabs">
                <span className="active">OVERVIEW</span>
                <span>TRUSTED BY INDUSTRY LEADERS</span>
                <span>THE ZETWERK ADVANTAGE</span>
                <span>WHY ZETWERK ELECTRONICS</span>
              </div>
            </div>

           {/* CONTENT */}
            <div className="section-b-content">

              <h2>
                Zetwerk Electronics: Your Partner in World-Class
                Electronics Manufacturing
              </h2>

              <p>
                Zetwerk Electronics is a contract manufacturing company that delivers
                end-to-end Electronics Manufacturing Services (EMS) with precision,
                scale, and reliability. From concept to production, we power innovation
                across industries, helping global and Indian brands bring high-quality
                electronic products to market faster.
              </p>

            </div>
           
            {/* 3️⃣ TRUSTED */}
            <div className="trusted fade-in">
              <h2>TRUSTED BY INDUSTRY LEADERS</h2>
            </div>
          </>
        )}

      </section>
          {/* ================= SECTION C ================= */}
    <section className="section-c">

      <div className="section-c-container">

        <div className="card">
          <img src="/hearables-wearables.svg" alt="" />
          <h3>Hearables and Wearables</h3>
          <p>Smartwatches, earbuds, speakers, and more.</p>
        </div>

        <div className="card">
          <img src="/telecom.svg" alt="" />
          <h3>Telecom</h3>
          <p>Phones, POS machines, and GPONs.</p>
        </div>

        <div className="card">
          <img src="/tv-displays.svg" alt="" />
          <h3>TV and Displays</h3>
          <p>LED TVs and IFPDs.</p>
        </div>

        <div className="card">
          <img src="/consumer-durables.svg" alt="" />
          <h3>Consumer Durables</h3>
          <p>Appliances and PCBA components.</p>
        </div>

        <div className="card">
          <img src="/it-hardware.svg" alt="" />
          <h3>IT hardware</h3>
          <p>Laptops, desktops, motherboards, and more.</p>
        </div>

        <div className="card">
          <img src="/auto-mobility.svg" alt="" />
          <h3>Auto & Mobility</h3>
          <p>EV chargers, fleet tracking, and automotive components.</p>
        </div>

        <div className="card">
          <img src="/aerospace-defense.svg" alt="" />
          <h3>Aerospace & Defense</h3>
          <p>Airborne telemetry, flight controllers, and RF PCBAs.</p>
        </div>

        <div className="card">
          <img src="/industrial.svg" alt="" />
          <h3>Industrial</h3>
          <p>Smart meters, power supplies, and motor controllers.</p>
        </div>

      </div>

    </section>
      {/* ================= SECTION D ================= */}
      <section className="section-d">

        <div className="section-d-wrapper">

          {/* LEFT CONTENT */}
          <div className="left">

            <h2>
              COMPREHENSIVE SOLUTIONS FOR EVERY <br />
              STAGE OF THE PRODUCT LIFECYCLE:
            </h2>

            <div className="grid">

              <div className="item">
                <span className="dot"></span>
                <div>
                  <h4>Design</h4>
                  <p>Develop advanced electronic components and assemblies</p>
                </div>
              </div>

              <div className="item">
                <span className="dot"></span>
                <div>
                  <h4>Manufacture</h4>
                  <p>
                    High-volume low-mix and low-volume high-mix precision-driven production
                  </p>
                </div>
              </div>

              <div className="item">
                <span className="dot"></span>
                <div>
                  <h4>Test</h4>
                  <p>Stringent quality checks for flawless performance</p>
                </div>
              </div>

              <div className="item">
                <span className="dot"></span>
                <div>
                  <h4>Distribute</h4>
                  <p>Efficient supply chain & logistics management</p>
                </div>
              </div>

              <div className="item">
                <span className="dot"></span>
                <div>
                  <h4>Repair</h4>
                  <p>Expert after-sales support and servicing</p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="right">
            <img src="/electronic-product-cycle.png" alt="Lifecycle" />
          </div>

        </div>

      </section>
      <section className="section-e">
        <div className="container">

        <h2>
          THE ZETWERK ADVANTAGE <br />
          Global Scale. Local Precision. Your trusted partner in Electronics.
        </h2>

        <h3 className="title">CUSTOMER PLANNING AND DEVELOPMENT</h3>

        <div className="section-e-content">  {/* ✅ renamed */}

          <div className="left-flow">
            <img src="/customer-planning.svg" alt="planning" />
          </div>

          <div className="right-flow">
            <div className="group">
              <img src="/customer-development.svg" alt="development" />
            </div>

            <p className="footer-note">
              IPO refers to initial procurement and management of materials...
            </p>
          </div>

        </div>

      </div>
     </section>
      <section className="section-f">
          <div className="section-f-container">

          {/* CARD 1 */}
          <div className="section-f-card">
            <img src="/warehousing.jpg" alt="Warehousing" />

            <div className="card-overlay">
              <div className="card-content">
                <div className="icon">⚙️</div>
                <h3>Optimized Logistics Warehousing</h3>
                <p>
                  With Just-in-Time (JIT) delivery, duty-free bonded imports, and
                  temperature-controlled warehouses, we streamline inventory
                  management, reduce costs, and improve cash flow.
                </p>
              </div>
            </div>

            <h3 className="card-title">Optimized Logistics Warehousing</h3>
          </div>

          {/* CARD 2 */}
          <div className="section-f-card">
            <img src="/scalable-manufacturing.jpg" alt="Manufacturing" />

            <div className="card-overlay">
              <div className="card-content">
                <div className="icon">⚙️</div>
                <h3>Agile & Scalable Manufacturing</h3>
                <p>
                  High-mix, high-flex manufacturing from prototype to production.
                  Ensuring traceability and efficiency with strong QA systems.
                </p>
              </div>
            </div>

            <h3 className="card-title">Agile & Scalable Manufacturing</h3>
          </div>

          {/* CARD 3 */}
          <div className="section-f-card">
            <img src="/global-manufacturing-supply-chain.jpg" alt="Supply Chain" />

            <div className="card-overlay">
              <div className="card-content">
                <div className="icon">⚙️</div>
                <h3>Global Manufacturing & Supply Chain</h3>
                <p>
                  Operating across India, ASEAN, Europe & NA with optimized
                  procurement, reduced lead time, and risk diversification.
                </p>
              </div>
            </div>

            <h3 className="card-title">Global Manufacturing & Supply Chain</h3>
          </div>

        </div>
      </section>
      {/* ================= SECTION G ================= */}
    <section className="section-g">
      <div className="section-g-container">

        <h2>Why Choose Zetwerk Electronics?</h2>

        <div className="section-g-grid">

          {/* ITEM 1 */}
          <div className="section-g-item">
            <img src="/img-1.svg" alt="manufacturing" />
            <h3>High-Mix, High-Flex Manufacturing</h3>
            <p>Agile production for all volume requirements.</p>
          </div>

          {/* ITEM 2 */}
          <div className="section-g-item">
            <img src="/img-2.svg" alt="quality" />
            <h3>Quality Assurance</h3>
            <p>Certified to global standards for flawless performance.</p>
          </div>

          {/* ITEM 3 */}
          <div className="section-g-item">
            <img src="/img-3.svg" alt="solutions" />
            <h3>End-to-End Solutions</h3>
            <p>
              Design, manufacturing, and supply chain management in one place.
            </p>
          </div>

          {/* ITEM 4 */}
          <div className="section-g-item">
            <img src="/img-4.svg" alt="global" />
            <h3>Global Reach, Local Expertise</h3>
            <p>
              Serving clients across India, the U.S., Mexico, Vietnam, and beyond.
            </p>
          </div>

        </div>

      </div>
    </section>
    {/* ================= SECTION H ================= */}
    <section className="section-h">

      {/* ===== OUR CUSTOMERS ===== */}
      <div className="section-h-row">
        <div className="section-h-left">
          <h2>Our Customers</h2>
        </div>

        <div className="section-h-right">
          <img src="/acer.svg" alt="acer" />
          <img src="/boat.svg" alt="boat" />
          <img src="/noise.svg" alt="noise" />
        </div>
      </div>

      {/* ===== CERTIFICATIONS ===== */}
      <div className="section-h-row">
        <div className="section-h-left">
          <h2>Certifications</h2>
        </div>

        <div className="section-h-right">
          <img src="/1.svg" alt="iso9001" />
          <img src="/2.svg" alt="iso14001" />
          <img src="/3.svg" alt="iso45001" />
          <img src="/4.svg" alt="esda" />
          <img src="/5.svg" alt="iatf" />
        </div>
      </div>

    </section>
    <section className="section-i">
      <div className="section-i-container">

        {/* LEFT SIDE */}
        <div className="section-i-left">
          <h3>
            CONTACT OUR <br />
            MANUFACTURING EXPERT
          </h3>

          <p className="desc">
            Zetwerk is your one-stop solution for complete end-to-end contract
            manufacturing and distribution. We provide:
          </p>

          <ul className="custom-list">
            <li>Robust traceability capabilities to decrease risk and improve compliance.</li>
            <li>Global raw material sourcing to protect cost and supplier resiliency.</li>
            <li>Secondary processing and special processes.</li>
            <li>Assembly, packaging, and distribution.</li>
            <li>Vendor-managed inventory to optimize component availability.</li>
            <li>Supply chain management to lower cost and reduce risk.</li>
            <li>
              End-to-end project management with weekly progress updates—
              keeping timelines transparent and delivery accountable.
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="section-i-right">

          <h2>CONTACT ZETWERK</h2>

          <form>

            <div className="row">
              <div className="field">
                <label>First Name*</label>
                <input type="text" />
              </div>

              <div className="field">
                <label>Last Name*</label>
                <input type="text" />
              </div>
            </div>

            <div className="row">
              <div className="field">
                <label>Email*</label>
                <input type="email" />
              </div>

              <div className="field">
                <label>Company Name*</label>
                <input type="text" />
              </div>
            </div>

            <div className="field full">
              <label>Tell Us About Your Project*</label>
              <textarea rows="4"></textarea>
            </div>

            {/* FILE BOX EXACT */}
            <div className="file-box">
              <p>
                File Upload <br />
                Accepts .pdf, .dwg, .step, .stl, .iges.
              </p>

              <div className="file-input">
                <button type="button">Choose File</button>
                <span>No file chosen</span>
              </div>
            </div>

            {/* CONSENT */}
            <p className="consent-text">
              We need your consent to communicate with you and to store and process
              your personal data.
            </p>

            <div className="checkbox">
              <input type="checkbox" />
              <span>I agree to receive communications from Zetwerk.*</span>
            </div>

            <div className="checkbox">
              <input type="checkbox" />
              <span>I agree to allow Zetwerk to store my data.*</span>
            </div>

            {/* CAPTCHA STYLE */}
            <div className="captcha-box">
              <div className="captcha-left">
                protected by reCAPTCHA
              </div>
              <div className="captcha-right"></div>
            </div>

            <button className="submit-btn">Get a Quote</button>

          </form>
        </div>

      </div>
    </section>
    </>
  );
};

export default Electronics;