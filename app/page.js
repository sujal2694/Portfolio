import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Certificates from "@/components/Certificates";
import React from "react";

export default function Home() {
  return (
    <React.Fragment>
      <Navbar />
      <main id="main-content">
        <Header />
        <Work />
        <About />
        <Services />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </React.Fragment>
  );
}
