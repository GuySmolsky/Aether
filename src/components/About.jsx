import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const photoWrapperRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const elements = containerRef.current.querySelectorAll('.reveal-text');
    
    elements.forEach(el => {
      gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });
  }, []);

  const handleMouseMove = (e) => {
    if(!photoWrapperRef.current) return;
    const rect = photoWrapperRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section className="about" ref={containerRef} id="studio">
      <div 
        className="about-content"
      >
        <p className="reveal-text about-text">
          We operate at the intersection of stark brutalism and profound elegance. Each structure is an orchestration of light, shadow, and unyielding material.
        </p>
        <div 
          className="about-photo-wrapper"
          ref={photoWrapperRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          data-cursor="none"
        >
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop" 
            alt="Concrete Architecture" 
            className="about-image about-image-grayscale"
          />
          <img 
            src="https://images.unsplash.com/photo-1628744876497-eb30460be9f6?q=80&w=2670&auto=format&fit=crop" 
            alt="Concrete Architecture Colorful" 
            className="about-image about-image-colorful"
            style={{
              clipPath: `circle(${isHovering ? 200 : 0}px at ${mousePos.x}px ${mousePos.y}px)`,
            }}
          />
          <div 
            className="lens-caption"
            style={{
              left: mousePos.x,
              top: mousePos.y,
              opacity: isHovering ? 1 : 0,
              transform: 'translate(-50%, -50%)',
            }}
          >
            Reveal
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
