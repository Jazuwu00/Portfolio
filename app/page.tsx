'use client'
import AboutMe from "./components/AboutMe";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import SetUp from "./components/SetUp";

export default function HomeContent() {
  return (
    <div>
      <Navbar />
      <HeroBanner />
      <AboutMe />
      <Technologies />
      <Experience />
      <Projects />
      <Education />
      <SetUp />
    </div>
  );
}

