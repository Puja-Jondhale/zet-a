import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Header.css";

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <header className="header">
      <div className="nav-container">

        {/* LOGO */}
        <div className="logo">
          <Link to="/">
            <img src="/logo1.webp" alt="logo" />
          </Link>
        </div>

        {/* DESKTOP NAV */}
        <nav className="nav">
          <ul>

            <li onClick={() => toggleMenu("industries")}>
              INDUSTRIES
              <span className={activeMenu === "industries" ? "rotate arrow" : "arrow"}>▾</span>

              {activeMenu === "industries" && (
                <div className="dropdown">
                  <Link to="/electronics">Electronics</Link>
                  <Link to="/AerospaceandDefence">Aerospace and defence</Link>
                  <Link to="/Energytransition">Energy transition</Link>
                  <Link to="/capitalgoods">Capital Goods</Link>
                  <Link to="/productand technology">Product and technology</Link>
                  <Link to="/commodities">Commodities</Link>
                  <Link to="/precisionmanufacturing">Precision Manufacturing</Link>
                </div>
              )}
            </li>

            <li onClick={() => toggleMenu("people")}>
              PEOPLE
              <span className={activeMenu === "people" ? "rotate arrow" : "arrow"}>▾</span>

              {activeMenu === "people" && (
                <div className="dropdown">
                  <p>Our Team</p>
                  <p>Board & Advisors</p>
                  <p>Life at Zetwerk</p>
                  <p>Careers</p>
                </div>
              )}
            </li>

            <li onClick={() => toggleMenu("resources")}>
              RESOURCES
              <span className={activeMenu === "resources" ? "rotate arrow" : "arrow"}>▾</span>

              {activeMenu === "resources" && (
                <div className="dropdown">
                  <p>Press Release</p>
                  <p>Media Centre</p>
                </div>
              )}
            </li>

            <li>INVESTOR RELATIONS</li>

          </ul>
        </nav>

        {/* BUTTON */}
        <button className="cta-btn">
          Get a Quote Now →
        </button>

        {/* MOBILE MENU */}
        <div className="hamburger" onClick={() => setMenuOpen(true)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* MOBILE MENU SAME AS BEFORE */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
        <div className="close-btn" onClick={() => setMenuOpen(false)}>✕</div>

        <ul className="mobile-nav">

          <li onClick={() => toggleMenu("industries")}>
            INDUSTRIES
            <span className={activeMenu === "industries" ? "rotate" : ""}>▾</span>
          </li>

          {
          activeMenu === "industries" && (
            <div className="mobile-sub">
              <Link to="/electronics">Electronics</Link>
              <p>Aerospace and defence</p>
              <p>Energy transition</p>
              <p>Capital Goods</p>
              <p>Product and technology</p>
              <p>Commodities</p>
              <p>Precision Manufacturing</p>
            </div>
          )}

          <li onClick={() => toggleMenu("people")}>
            PEOPLE
            <span className={activeMenu === "people" ? "rotate" : ""}>▾</span>
          </li>

          {activeMenu === "people" && (
            <div className="mobile-sub">
              <p>Our Team</p>
              <p>Board & Advisors</p>
              <p>Life at Zetwerk</p>
              <p>Careers</p>
            </div>
          )}

          <li onClick={() => toggleMenu("resources")}>
            RESOURCES
            <span className={activeMenu === "resources" ? "rotate" : ""}>▾</span>
          </li>

          {activeMenu === "resources" && (
            <div className="mobile-sub">
              <p>Press Release</p>
              <p>Media Centre</p>
            </div>
          )}

          <li>INVESTOR RELATIONS</li>

        </ul>

        <button className="mobile-cta">Get a Quote Now →</button>

        <div className="mobile-links">
          <p>CSR POLICY</p>
          <p>WHISTLE BLOWER POLICY</p>
          <p>DISCLOSURE</p>
        </div>

        <div className="social-icons">
          <FaXTwitter />
          <FaFacebookF />
          <FaInstagram />
          <FaLinkedinIn />
          <FaYoutube />
        </div>
      </div>
    </header>
  );
};

export default Header;