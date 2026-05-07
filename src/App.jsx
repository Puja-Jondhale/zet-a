import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import StatsSection from "./components/StatSection";
import Verticals from "./components/Verticals";
import Clients from "./components/Clients";
import Advantage from "./components/Advantage";
import GlobalFootprint from "./components/GlobalFootprint";
import SuppliersSection from "./components/SuppliersSection";
import ZetwerkOS from "./components/ZetwerkOS";
import Board from "./components/Board";
import Leadership from "./components/Leadership";
import InvestorsSection from "./components/InvestorsSection";
import Footer from "./components/Footer";
import Electronics from "./components/Electronics";
import AerospaceandDefence from "./components/AerospaceandDefence";
import Energytransition from "./components/Energytransition";
import "./App.css";

/* HOME PAGE */
const HomePage = () => {
  return (
    <>
      <Home />
      <About />
      <StatsSection />
      <Verticals />
      <Clients />
      <Advantage />
      <GlobalFootprint />
      <SuppliersSection />
      <ZetwerkOS />
      <Board />
      <Leadership />
      <InvestorsSection />
    </>
  );
};

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/aerospaceandDefence" element={<AerospaceandDefence/>}/>
        <Route path="/Energytransition" element={<Energytransition/>}/>
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;