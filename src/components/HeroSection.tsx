'use client';
import Image from "next/image";
import Shuffle from "@/utiles/shuffle";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export default function HeroSection() {
  useGSAP(() => {
    gsap.from(".hero-animate", {
      delay: 3.2,
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
    gsap.from(".profile-image", {
      delay: 3.2,
      x: -20,
      opacity: 0,
      duration: 2,
      ease: "power3.out"
    });
    gsap.from(".menu-button", {
      delay: 3.5,
      opacity: 0,
      y: -20,
      duration: 1,
      ease: "power3.out"
    });

    // Scroll indicator animation (mobile only)
    gsap.from(".scroll-indicator", {
      delay: 3.8,
      opacity: 0,
      y: -10,
      duration: 1,
      ease: "power3.out"
    });

    // Continuous bounce animation
    gsap.to(".scroll-indicator", {
      y: 10,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });
  }, []);

  
  return (
    <>
      <style>{`
        .hero {
          position: relative;
          width: 100vw;
          height: 100vh;
          background: var(--blanquecino);
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          overflow: hidden;
          z-index: 1;
        }

        .hero-column {
          border-right: 1px solid #e3e3e3;
        }

        .hero-column:last-child {
          border-right: none;
        }

        @media (max-width: 768px) {
          .hero {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        .PortfolioTitle {
          font-family: 'geist', sans-serif;
          font-size:14px;
          letter-spacing: 0.05em;
          color: #efefef;
          text-align: start;
          z-index: 1;
          mix-blend-mode: difference;
          padding: 8px 12px;
        }

        header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          display: flex;
          align-items: flex-start;
          justify-content: flex-start;
          padding: 1rem;
          z-index: 1000;
          mix-blend-mode: difference;
        }
          
        .hero-content {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-columns: repeat(8, 1fr);
            grid-template-rows: repeat(4, min-content);
            align-content: center;

            z-index: 3;
            color: var(--negrote);
        }

        .services-text{
            grid-column: 6 / 8;
            grid-row: 1;
            text-align: left;
            font-family: var(--font-geist);
            font-size: 0.9rem;
            line-height: 1.4;
            align-self: start;
            text-transform: uppercase;
            z-index: 1;
            font-family: "geist", sans-serif;
        }

        @media (max-width: 768px) {
          .services-text {
            grid-column: 2 / 5;
            grid-row: 4;
            text-align: left;
            font-size: 0.8rem;
            align-self: end;
            padding: 0 1rem 3rem 0;
            margin-top: 4rem;
          }
        }
            
        .reveal-wrapper {
              overflow: hidden;
              display: block;
              line-height: 1.2;
        }
        
        .profile-image {
            position: absolute;
            top: -5vh;
            left: 10%;
            transform: translateX(-50%);

            height: auto;
            object-fit: cover;
            z-index: 4;
            border-radius: 8px;
        }

        @media (max-width: 768px) {
          .profile-image {
            display: none;
          }
        }

        .hero-title {
          display: contents;
        }

        .hero-row-1 {
                grid-column: 4 / 7;
                grid-row: 2;
                display: flex;
                align-items: flex-end;
                justify-content: flex-start;
                z-index: 2;
               
                margin-top: 2vh;
                margin-left: -8vw;
        }

        @media (max-width: 768px) {
          .hero-row-1 {
            grid-column: 4 / 6;
            justify-content: center;
            margin-left: 0;
            margin-top: 0;
          }
        }

        .line-1 {
                font-family: var(--font-anton), sans-serif;
                font-weight: 400;
                grid-row: 2;
                grid-column: 3 / 7;
                font-size: 16vw;
                text-transform: uppercase;
                letter-spacing: normal;
                line-height: 1.15;
                z-index: 2;
                margin-bottom: -0.05em;
        }

        @media (max-width: 768px) {
          .line-1 {
            font-size: 18vw;
          }
        }
        
        .line-2 {
            font-family: 'Playfair Display', serif;
            font-style: italic;
            font-size: 8.5vw;
            font-weight: 400;
            margin-bottom: 0;
            z-index: 3;
        }

        @media (max-width: 768px) {
          .line-2 {
            font-size: 10vw;
          }
        }
        
        .line-3 {
                font-family: var(--font-anton), sans-serif;
                font-weight: 400;
                font-size: 15.5vw;
                text-transform: uppercase;
                letter-spacing: normal;
                grid-column: 4 / 7;
                grid-row: 3;
                line-height: 0.85;
                white-space: nowrap;
                z-index: 2;
                margin-left: -3vw;
        }

        @media (max-width: 768px) {
          .line-3 {
            grid-column: 2 / 6;
            text-align: center;
            margin-left: 0;
            font-size: 18vw;
          }
        }
       
        .header-layout {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .menu-button {
          font-family: 'Mango Grotesque', sans-serif;
          font-weight: 800;
          font-size: 3rem;
          text-transform: uppercase;
          letter-spacing: 0.01em;
          background-color: #fff;
          color: #000;
          padding: 0.6rem 0.5rem 0.2rem 0.5rem;
          cursor: none;
          
          line-height: 0.8;
          border-radius: 8px;
          transition: background-color 0.3s ease, color 0.3s ease;
          transform: translateX(-20px);
        }

        .scroll-indicator {
          display: none;
        }

        @media (max-width: 768px) {
          .scroll-indicator {
            display: flex;
            position: absolute;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
            z-index: 10;
            color: var(--negrote);
          }

          .scroll-text {
            font-family: 'geist', sans-serif;
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 500;
          }

          .scroll-arrow {
            width: 24px;
            height: 24px;
            border: 2px solid var(--negrote);
            border-left: none;
            border-top: none;
            transform: rotate(45deg);
          }
        }

        
      `}</style>
      
      <div className="hero" >
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <Image src="/yowebduro.png" alt="Enrique Gonzalez" width={750} height={1004} className="profile-image " />
    </div>
        <header className="header-layout">
          <h1 className="PortfolioTitle">PORTAFOLIO <br /> DE <br />ENRIQUE <br /> GONZALEZ</h1>
        </header>
        <div className="hero-content">
            <div className="services-text">
                <div className="reveal-wrapper"><b>¿Necesitas ayuda con tu sitio web?</b></div>
                <div className="reveal-wrapper">¡Hola! Soy Kike, un desarrollador full-stack</div>
                <div className="reveal-wrapper">con un gran amor por el frontend.</div>
            </div>

            {/* Scroll Indicator - Mobile Only */}
            <div className="scroll-indicator">
              <span className="scroll-text">Scroll</span>
              <div className="scroll-arrow"></div>
            </div>
            <div className="hero-title">
                <div className="hero-row-1 hero-animate">
                    <Shuffle 
                        text="Front" 
                        tag="span"
                        className="line-1 reveal-wrapper-hero"
                        shuffleDirection="right"
                        duration={0.35}
                        stagger={5}
                        threshold={0.1}
                        triggerOnce={true}
                    />
                    <div className="line-2 reveal-wrapper-hero">end</div>
                </div>
                
                <Shuffle 
                    text="Developer" 
                    tag="span"
                    className="line-3 reveal-wrapper-hero hero-animate"
                    shuffleDirection="right"
                    duration={0.35}
                    stagger={5}
                    threshold={0.1}
                    triggerOnce={true}
                />
                
            </div>
        </div>
      
    </>
  );
}
