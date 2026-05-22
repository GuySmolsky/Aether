import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "The Glass House",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Concrete Sanctuary",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Monolithic Core",
    img: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2671&auto=format&fit=crop"
  }
];

const Work = () => {
  const containerRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.work-item');
      
      let tween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 2.5,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + scrollWrapperRef.current.offsetWidth
        }
      });
      
      // Reveal items and Parallax effect on images
      sections.forEach((section) => {
        const imgContainer = section.querySelector('.work-img-container');
        const img = section.querySelector('.work-item-img');

        gsap.fromTo(imgContainer,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              containerAnimation: tween,
              start: "left 80%",
              toggleActions: "play none none reverse"
            }
          }
        );

        gsap.fromTo(img, 
          { scale: 1.2, x: "-10%" },
          { 
            scale: 1, x: "10%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              containerAnimation: tween,
              scrub: 2.5,
              start: "left right",
              end: "right left",
            }
          }
        );
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section className="work" ref={containerRef} id="projects">
      <div className="work-scroll-wrapper" ref={scrollWrapperRef}>
        {projects.map((project, idx) => (
          <div className="work-item" key={idx}>
            <div className="work-item-inner">
              <div className="work-img-container">
                <img src={project.img} alt={project.title} className="work-item-img" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Work;
