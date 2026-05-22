import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const heading = "CRAFTING SILENCE THROUGH STRUCTURE".split(" ");

  const container = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { y: "120%", opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <motion.h1 
          className="hero-heading"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {heading.map((word, index) => (
            <span key={index} className="word-wrapper">
              <motion.span variants={item} className="word">
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll to explore</span>
        <div className="hero-scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
