"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene from './Scene';

gsap.registerPlugin(ScrollTrigger);
import { useGSAP } from '@gsap/react';

const Overlay = () => {
  const [hoveredVibe, setHoveredVibe] = useState('everyday');
  
  const heroRef = useRef(null);
  const detailsRef = useRef(null);
  const collectionRef = useRef(null);
  const footerRef = useRef(null);
  const img1Ref = useRef(null);

  const img2Ref = useRef(null);
  const img3Ref = useRef(null);
  const img4Ref = useRef(null);
  const img5Ref = useRef(null);
  const img6Ref = useRef(null);

  useGSAP(() => {
    // Positions array for linear sliding
    const pos = [
      { xPercent: -400, scale: 0.6, opacity: 0, zIndex: 1 },   // 0 (FAR_FAR_FAR_LEFT)
      { xPercent: -300, scale: 0.6, opacity: 0, zIndex: 1 },   // 1 (FAR_FAR_LEFT)
      { xPercent: -200, scale: 0.6, opacity: 0, zIndex: 1 },   // 2 (FAR_LEFT)
      { xPercent: -100, scale: 0.6, opacity: 0.6, zIndex: 5 }, // 3 (LEFT)
      { xPercent: 0, scale: 1, opacity: 1, zIndex: 10 },       // 4 (CENTER)
      { xPercent: 100, scale: 0.6, opacity: 0.6, zIndex: 5 },  // 5 (RIGHT)
      { xPercent: 200, scale: 0.6, opacity: 0, zIndex: 1 },    // 6 (RIGHT_OUT)
      { xPercent: 300, scale: 0.6, opacity: 0, zIndex: 1 },    // 7 (FAR_RIGHT)
      { xPercent: 400, scale: 0.6, opacity: 0, zIndex: 1 },    // 8 (FAR_FAR_RIGHT)
      { xPercent: 500, scale: 0.6, opacity: 0, zIndex: 1 },    // 9
    ];

    const images = [img1Ref, img2Ref, img3Ref, img4Ref, img5Ref, img6Ref];

    // Initial setup: img4 is LEFT, img5 is CENTER, img6 is RIGHT
    images.forEach((img, i) => {
      gsap.set(img.current, pos[i]);
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 1,
      }
    });

    // Pin Section 2 and automatically cycle hover states on scroll
    ScrollTrigger.create({
      trigger: detailsRef.current,
      start: "top top",
      end: "+=150%", // Pin for 1.5x screen height
      pin: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.33) {
          setHoveredVibe(prev => prev !== 'everyday' ? 'everyday' : prev);
        } else if (p < 0.66) {
          setHoveredVibe(prev => prev !== 'afterhours' ? 'afterhours' : prev);
        } else {
          setHoveredVibe(prev => prev !== 'tailoring' ? 'tailoring' : prev);
        }
      }
    });

    // Creative 3D Reveal animation for Section 2 text
    gsap.fromTo(".vibe-anim-target", 
      { 
        clipPath: "inset(100% 0% 0% 0%)", 
        y: 50, 
        rotateX: -45, 
        opacity: 0, 
        transformPerspective: 1000 
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
        rotateX: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: detailsRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Creative 3D Reveal animation for Section 3 text
    gsap.fromTo(".collection-anim-target", 
      { 
        clipPath: "inset(100% 0% 0% 0%)", 
        y: 50, 
        rotateX: -45, 
        opacity: 0, 
        transformPerspective: 1000 
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
        rotateX: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: collectionRef.current,
          start: "top 50%",
          toggleActions: "restart reverse restart reverse"
        }
      }
    );

    // Image Collage Entrance animation (Alternating Top/Bottom)
    gsap.from(".collage-img-wrapper", {
      scrollTrigger: {
        trigger: collectionRef.current,
        start: "top 50%",
        toggleActions: "restart reverse restart reverse"
      },
      y: (i) => (i % 2 === 0 ? -200 : 200), // Evens from top, Odds from bottom
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: "power4.out"
    });

    // Extra Smooth Reveal animation for Section 4 (Footer)
    gsap.fromTo(".footer-anim-target", 
      { 
        clipPath: "inset(100% 0% 0% 0%)", 
        y: 60, 
        rotateX: -30, 
        opacity: 0, 
        transformPerspective: 1000 
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
        rotateX: 0,
        opacity: 1,
        duration: 1.5, // slightly longer for extra smoothness
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 60%",
          toggleActions: "restart none none reverse"
        }
      }
    );

    // Step 1
    images.forEach((img, i) => {
      tl.to(img.current, { ...pos[i + 1], duration: 1 }, 0);
    });

    // Step 2
    images.forEach((img, i) => {
      tl.to(img.current, { ...pos[i + 2], duration: 1 }, 1);
    });

    // Step 3
    images.forEach((img, i) => {
      tl.to(img.current, { ...pos[i + 3], duration: 1 }, 2);
    });

  }, []);

  return (
    <div id="main-container" className="relative w-full no-scrollbar overflow-hidden">
      
      <section ref={heroRef} className="h-screen w-full flex flex-col items-center justify-center pointer-events-auto relative z-10 overflow-hidden bg-transparent">
            
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none z-30">
              <img ref={img6Ref} src="/assets/2.png" alt="Hero 2" className="absolute w-[50%] md:w-[35%] object-contain will-change-transform max-h-[80vh]" />
              <img ref={img5Ref} src="/assets/1.png" alt="Hero 1" className="absolute w-[50%] md:w-[35%] object-contain will-change-transform max-h-[80vh]" />
              <img ref={img4Ref} src="/assets/3.png" alt="Hero 3" className="absolute w-[50%] md:w-[35%] object-contain will-change-transform max-h-[80vh]" />
              <img ref={img3Ref} src="/assets/2.png" alt="Hero 2" className="absolute w-[50%] md:w-[35%] object-contain will-change-transform max-h-[80vh]" />
              <img ref={img2Ref} src="/assets/1.png" alt="Hero 1" className="absolute w-[50%] md:w-[35%] object-contain will-change-transform max-h-[80vh]" />
              <img ref={img1Ref} src="/assets/3.png" alt="Hero 3" className="absolute w-[50%] md:w-[35%] object-contain will-change-transform max-h-[80vh]" />
            </div>

            <div className="flex flex-col items-center justify-center z-20 pointer-events-none">
              <h1 className="text-[15vw] md:text-[10vw] font-['Bodoni_Moda'] font-bold uppercase leading-none mix-blend-difference text-white">
                Seron
              </h1>
              <p className="text-xs md:text-sm tracking-[0.4em] uppercase mt-4 mix-blend-difference text-gray-300">
                Wear Your Power
              </p>
            </div>

            {/* Scroll to End Button */}
            <div 
              className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-50 cursor-pointer group flex flex-col items-center pointer-events-auto"
              onClick={() => {
                const targetY = document.documentElement.scrollHeight - window.innerHeight;
                const startY = window.scrollY;
                gsap.to({y: startY}, {
                  y: targetY,
                  duration: 40, // Glacial pace
                  ease: "none", // Constant linear speed (prevents speeding up in the middle)
                  onUpdate: function() {
                    window.scrollTo(0, this.targets()[0].y);
                  }
                });
              }}
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-700 flex items-center justify-center group-hover:border-white group-hover:bg-white/5 transition-all duration-300 animate-bounce">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-white transition-colors duration-300">
                  <path d="M12 5v14M19 12l-7 7-7-7"/>
                </svg>
              </div>
            </div>
          </section>

      <section ref={detailsRef} id="details-section" className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center md:justify-between px-8 md:px-32 py-20 md:py-0 pointer-events-auto relative z-10 bg-white overflow-hidden">
        {/* Shop by Vibe Content */}
        <div className="w-full md:w-1/2 relative z-10 text-black">
          <div className="vibe-anim-target">
            <h2 className="text-xl md:text-3xl font-light mb-16 tracking-widest text-gray-500">Shop by Vibe</h2>
          </div>
          
          <ul className="flex flex-col gap-12 w-full">
            <li 
              className={`transition-opacity duration-500 cursor-pointer ${hoveredVibe === 'everyday' ? 'opacity-100' : 'opacity-30 hover:opacity-70'}`}
              onMouseEnter={() => setHoveredVibe('everyday')}
            >
              <div className="vibe-anim-target">
                <h3 className="text-4xl md:text-6xl font-light uppercase tracking-tight mb-2">The Everyday Modern</h3>
                <p className="text-sm md:text-base text-gray-600 font-light">Elevated essentials for the modern muse.</p>
              </div>
            </li>
            
            <li 
              className={`transition-opacity duration-500 cursor-pointer ${hoveredVibe === 'afterhours' ? 'opacity-100' : 'opacity-30 hover:opacity-70'}`}
              onMouseEnter={() => setHoveredVibe('afterhours')}
            >
              <div className="vibe-anim-target">
                <h3 className="text-4xl md:text-6xl font-light uppercase tracking-tight mb-2">After Hours</h3>
                <p className="text-sm md:text-base text-gray-600 font-light">Effortless evening silhouettes.</p>
              </div>
            </li>
            
            <li 
              className={`transition-opacity duration-500 cursor-pointer ${hoveredVibe === 'tailoring' ? 'opacity-100' : 'opacity-30 hover:opacity-70'}`}
              onMouseEnter={() => setHoveredVibe('tailoring')}
            >
              <div className="vibe-anim-target">
                <h3 className="text-4xl md:text-6xl font-light uppercase tracking-tight mb-2">The Structured Tailoring</h3>
                <p className="text-sm md:text-base text-gray-600 font-light">Sharp lines and confident cuts.</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Side Featured Image */}
        <div className="flex w-full md:w-1/2 h-[40vh] md:h-[80vh] mt-16 md:mt-0 justify-center md:justify-end items-center relative z-10 perspective-1000">
          <img 
            src="/assets/6.png" 
            alt="Everyday Vibe" 
            className={`absolute w-[70%] md:w-[80%] max-h-[40vh] md:max-h-[80vh] object-contain transition-all duration-1000 hover:scale-105 hover:-translate-y-4 ${hoveredVibe === 'everyday' ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'}`}
            style={{ filter: "drop-shadow(0px 30px 50px rgba(0,0,0,0.25)) drop-shadow(0px 10px 20px rgba(0,0,0,0.1))" }}
          />
          <img 
            src="/assets/7.png" 
            alt="After Hours Vibe" 
            className={`absolute w-[70%] md:w-[80%] max-h-[40vh] md:max-h-[80vh] object-contain transition-all duration-1000 hover:scale-105 hover:-translate-y-4 ${hoveredVibe === 'afterhours' ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'}`}
            style={{ filter: "drop-shadow(0px 30px 50px rgba(0,0,0,0.25)) drop-shadow(0px 10px 20px rgba(0,0,0,0.1))" }}
          />
          <img 
            src="/assets/8.png" 
            alt="Tailoring Vibe" 
            className={`absolute w-[70%] md:w-[80%] max-h-[40vh] md:max-h-[80vh] object-contain transition-all duration-1000 hover:scale-105 hover:-translate-y-4 ${hoveredVibe === 'tailoring' ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'}`}
            style={{ filter: "drop-shadow(0px 30px 50px rgba(0,0,0,0.25)) drop-shadow(0px 10px 20px rgba(0,0,0,0.1))" }}
          />
        </div>
      </section>

      {/* Collection/Showcase Section */}
      <section ref={collectionRef} id="collection-section" className="min-h-screen w-full flex flex-col-reverse md:flex-row items-center justify-center md:justify-between px-8 md:px-32 py-20 md:py-0 pointer-events-auto relative z-10 bg-black overflow-hidden">
        
        {/* Editorial Image Row - Left (Single Line, Overlapping, Staggered) */}
        <div className="w-full md:w-2/3 h-auto min-h-[50vh] md:min-h-[90vh] relative z-10 flex items-center justify-center mt-12 md:mt-0 px-4 md:px-0">
          <div className="flex items-center justify-center">
            {['12', '13', '14', '15', '16', '17', '18'].map((num, i) => (
              <div 
                key={num}
                className={`collage-img-wrapper relative ${i !== 0 ? '-ml-16 sm:-ml-20 md:-ml-28 lg:-ml-32 xl:-ml-40' : ''}`}
                style={{ zIndex: i }}
              >
                <img 
                  src={`/assets/${num}.png`} 
                  alt={`Look ${num}`}
                  className={`
                    w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 object-contain relative
                    cursor-pointer transition-all duration-300 hover:z-50 hover:scale-110
                    ${i % 2 === 0 ? '-translate-y-6 md:-translate-y-12' : 'translate-y-6 md:translate-y-12'}
                  `}
                  style={{ 
                    filter: "drop-shadow(0px 30px 50px rgba(255,255,255,0.15)) drop-shadow(0px 10px 20px rgba(255,255,255,0.1))" 
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating Text Right */}
        <div className="w-full md:w-1/3 text-right flex flex-col items-end relative z-50 text-white">
          <div className="collection-anim-target">
            <h2 className="text-5xl md:text-[6vw] font-['Bodoni_Moda'] font-bold mb-4 uppercase leading-none">Silhouette</h2>
          </div>
          <div className="collection-anim-target">
            <div className="w-12 h-1 bg-white mb-8"></div>
          </div>
          <div className="collection-anim-target">
            <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed mb-10 max-w-sm">
              Our latest collection features architectural silhouettes that redefine the human form. Structured yet fluid, bold yet understated.
            </p>
          </div>
          <div className="collection-anim-target">
            <button className="border border-white px-8 py-3 uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-colors duration-500">
              Discover Collection
            </button>
          </div>
        </div>
      </section>

      {/* Footer / Final Section */}
      <section ref={footerRef} id="footer-section" className="h-screen w-full flex flex-col items-center justify-end pb-24 pointer-events-auto relative z-10 bg-white">
        
        {/* Local 3D Scene */}
        <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 30 }}>
          <Scene />
        </div>

        {/* Let's Connect Block - Absolute Top Center */}
        <div className="absolute top-16 md:top-24 left-0 w-full px-8 flex flex-col items-center text-center z-20 pointer-events-auto">
          <div className="footer-anim-target">
            <h2 className="text-3xl md:text-5xl font-['Bodoni_Moda'] font-bold mb-6 text-black uppercase">Let’s Connect</h2>
          </div>
          <div className="footer-anim-target">
            <p className="text-sm md:text-base text-gray-600 font-light max-w-2xl mb-12">
              Have a question about sizing, need styling advice, or just want to say hello? We’d love to hear from you. The SERON team is always here to help you find your perfect fit.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 text-sm text-gray-800 font-light">
            <div className="flex flex-col footer-anim-target">
              <span className="font-medium mb-1 uppercase tracking-wider text-xs">Email</span>
              <a href="mailto:hello@seronbrand.com" className="hover:text-black transition-colors font-medium">hello@seronbrand.com</a>
              <span className="text-gray-500 text-xs mt-1">(We aim to reply within 24 hours!)</span>
            </div>
            <div className="flex flex-col footer-anim-target">
              <span className="font-medium mb-1 uppercase tracking-wider text-xs">Phone</span>
              <a href="tel:+18005550199" className="hover:text-black transition-colors font-medium">+1 (800) 555-0199</a>
              <span className="text-gray-500 text-xs mt-1">(Available Mon-Fri, 9 AM - 5 PM)</span>
            </div>
            <div className="flex flex-col footer-anim-target">
              <span className="font-medium mb-1 uppercase tracking-wider text-xs">Social</span>
              <a href="#" className="hover:text-black transition-colors font-medium">@SeronBrand</a>
              <span className="text-gray-500 text-xs mt-1">Slide into our DMs</span>
            </div>
          </div>
        </div>

        <div className="footer-anim-target relative" style={{ zIndex: 10 }}>
          <h2 className="text-[12vw] md:text-[8vw] font-['Bodoni_Moda'] font-bold uppercase text-black mb-4 leading-none">
            Seron
          </h2>
        </div>
        <div className="footer-anim-target relative" style={{ zIndex: 10 }}>
          <p className="text-[10px] md:text-xs tracking-widest uppercase text-gray-500">
            © 2026 Seron Studios. All rights reserved.
          </p>
        </div>

        {/* Scroll to Top Button */}
        <div 
          className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-50 cursor-pointer group flex flex-col items-center pointer-events-auto"
          onClick={() => {
            const startY = window.scrollY;
            gsap.to({y: startY}, {
              y: 0,
              duration: 1.5, // Fast speed
              ease: "power3.inOut",
              onUpdate: function() {
                window.scrollTo(0, this.targets()[0].y);
              }
            });
          }}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-black group-hover:bg-black/5 transition-all duration-300 animate-bounce">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-black transition-colors duration-300">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Overlay;
