import About from "@/components/About";
import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Work from "@/components/Work";
import React from "react";

export default function Home() {
  return (
    <React.Fragment>
      <Navbar />
      <main id="main-content">
        <Header />
        <AboutMe />
        <Work />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </React.Fragment>
  );
}
