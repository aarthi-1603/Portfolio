import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I'm Your Name</h1>
        <p>I'm a passionate developer building web experiences.</p>
        <a href="#projects" className="hero-btn">View My Work</a>
      </div>
    </section>
  );
};

export default Hero;
