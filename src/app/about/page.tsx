"use client";
import React, { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { 
  SiJavascript, SiTypescript, SiHtml5, SiReact, SiPhp, SiFigma,
  SiDocker, SiVuedotjs, SiExpress, SiNextdotjs, SiLinux, SiNginx,
  SiLaravel, SiNodedotjs, SiSupabase, SiVercel, SiShopify, SiWordpress,
  SiFlutter, SiApachejmeter, SiPostgresql
} from 'react-icons/si';
import { FaAws, FaCss3Alt } from 'react-icons/fa';
import { TbBrandReactNative } from 'react-icons/tb';
import LogoLoop from '@/components/LogoLoop';
import { TechLogo } from '@/components/TechLogo';
import HamburgerMenu from '@/components/HamburgerMenu';
import Shuffle from '@/utiles/shuffle';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const masonryRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useGSAP(() => {
    // Masonry scroll animation (only on desktop)
    if (!isMobile && masonryRef.current) {
      const masonryInner = masonryRef.current.querySelector('.about-masonry-inner') as HTMLElement;
      if (masonryInner) {
        const masonryHeight = masonryInner.scrollHeight;
        const containerHeight = masonryRef.current.clientHeight;
        const scrollDistance = masonryHeight - containerHeight;

        gsap.to(masonryInner, {
          y: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: masonryRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: 1
          }
        });
      }
    }

    // Text blocks animation (desktop and mobile)
    const textBlocks = document.querySelectorAll('.about-text-block');
    textBlocks.forEach((block, index) => {
      gsap.to(block, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: index * 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: block,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    });

    // Scroll indicator animation (mobile only)
    if (isMobile) {
      gsap.from(".about-scroll-indicator", {
        delay: 1,
        opacity: 0,
        y: -10,
        duration: 1,
        ease: "power3.out"
      });

      gsap.to(".about-scroll-indicator", {
        y: 10,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }

    // Contact Marquee Animation
    if (marqueeTrackRef.current) {
      gsap.to(marqueeTrackRef.current, {
        x: "-50%",
        duration: 25,
        ease: "none",
        repeat: -1
      });
    }
  }, [isMobile]);

  return (
    <>
      <style>{`
        .about-page {
          min-height: 100vh;
          width: 100vw;
          background-color: #121212;
          position: relative;
          overflow-x: hidden;
        }

        .about-grid-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          gap: 0;
          pointer-events: none;
          z-index: 1;
        }

        .about-grid-column {
          height: 100%;
          border-right: 1px solid rgba(255, 255, 255, 0.2);
        }

        .about-grid-column:first-child {
          border-left: 1px solid rgba(255, 255, 255, 0.08);
        }

        @media (max-width: 768px) {
          .about-grid-container {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        /* Hero Section */
        .about-hero {
          position: relative;
          z-index: 2;
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .about-hero-title {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: clamp(4rem, 12vw, 12rem);
          font-weight: 800;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 2rem;
          line-height: 1;
          text-align: center;
        }

        .about-hero-title-desktop {
          display: block;
        }

        .about-hero-title-mobile {
          display: none;
        }

        @media (max-width: 768px) {
          .about-hero-title-desktop {
            display: none;
          }

          .about-hero-title-mobile {
            display: block;
          }
        }

        .about-hero-description {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2.5vw, 2rem);
          color: rgba(255, 255, 255, 0.7);
          max-width: 800px;
          line-height: 1.6;
          text-align: center;
        }

        .about-scroll-indicator {
          display: none;
        }

        @media (max-width: 768px) {
          .about-scroll-indicator {
            display: flex;
            position: absolute;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
            z-index: 10;
            color: #fff;
          }

          .about-scroll-text {
            font-family: 'geist', sans-serif;
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 500;
          }

          .about-scroll-arrow {
            width: 24px;
            height: 24px;
            border: 2px solid #fff;
            border-left: none;
            border-top: none;
            transform: rotate(45deg);
          }
        }

        /* Content Section */
        .about-content-section {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 4rem 0rem;
        }

        .about-content-wrapper {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          gap: 4rem;
          align-items: center;
        }

        .about-text-content {
          flex: 0 0 60%;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        @media (max-width: 768px) {
          .about-text-content {
            align-items: center;
            padding: 0 2rem;
          }
        }

        .about-text-block {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          opacity: 0;
        }

        @media (max-width: 768px) {
          .about-text-block {
            text-align: center;
            max-width: 600px;
          }
        }

        .about-text-label {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: clamp(1.5rem, 3vw, 2.5rem);
          font-weight: 800;
          text-transform: uppercase;
          color: #fff;
          line-height: 1;
        }

        .about-text-description {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1rem, 1.5vw, 1.25rem);
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
        }

        .about-masonry {
          flex: 0 0 40%;
          height: 80vh;
          overflow: hidden;
          position: relative;
        }

        @media (max-width: 768px) {
          .about-masonry {
            display: none;
          }
        }

        .about-masonry-inner {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          grid-auto-rows: 150px;
        }

        .about-masonry-item {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          overflow: hidden;
          position: relative;
        }

        .about-masonry-item:nth-child(1) {
          grid-row: span 2;
        }

        .about-masonry-item:nth-child(3) {
          grid-row: span 2;
        }

        .about-masonry-item:nth-child(5) {
          grid-row: span 2;
        }

        @media (max-width: 1024px) {
          .about-content-wrapper {
            flex-direction: column;
          }

          .about-text-content,
          .about-masonry {
            flex: 1 1 100%;
          }
        }

        /* Skills Section */
        .about-skills-section {
          position: relative;
          z-index: 2;
          width: 100vw;
          height: 100vh;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-template-rows: repeat(2, 1fr);
          gap: 1rem;
          padding: 1rem;
          background-color: #121212;
        }

        .skill-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 2rem;
          padding-bottom: 0;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          overflow: hidden;
          position: relative;
        }

        .skill-card-header {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .skill-card-title {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: clamp(1.5rem, 3vw, 2.5rem);
          font-weight: 800;
          text-transform: uppercase;
          color: #fff;
          line-height: 1;
        }

        .skill-card-subtitle {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(0.875rem, 1.5vw, 1rem);
          color: rgba(255, 255, 255, 0.5);
        }

        .skill-carousel {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-left: -2rem;
          margin-right: -2rem;
          margin-bottom: -2rem;
        }

        .skill-carousel .logoloop__list {
          list-style: none !important;
        }

        .skill-carousel .logoloop__item {
          list-style: none !important;
        }

        .skill-carousel .logoloop__item::marker {
          display: none !important;
        }

        @media (max-width: 768px) {
          .about-skills-section {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(4, 1fr);
            height: auto;
            min-height: 100vh;
          }

          .skill-carousel {
            min-height: 200px;
            padding-bottom: 2rem;
          }
        }

        /* Header styles */
        .about-header {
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

        .about-portfolio-title {
          font-family: 'geist', sans-serif;
          font-size: 14px;
          letter-spacing: 0.05em;
          color: #efefef;
          text-align: start;
          z-index: 1;
          mix-blend-mode: difference;
          padding: 8px 12px;
        }

        /* Contact Marquee Section */
        .contact-marquee {
          overflow: hidden;
          width: 100%;
          background: #121212;
          padding: 3rem 0;
          position: relative;
          z-index: 2;
        }

        .contact-marquee-desktop {
          display: block;
        }

        .contact-marquee-mobile {
          display: none;
        }

        @media (max-width: 768px) {
          .contact-marquee-desktop {
            display: none;
          }

          .contact-marquee-mobile {
            display: block;
          }
        }

        .contact-marquee-track {
          display: flex;
          white-space: nowrap;
          will-change: transform;
        }

        .marquee-text {
          font-family: 'Playfair Display', serif;
          font-size: clamp(4rem, 10vw, 10rem);
          font-weight: 700;
          text-transform: lowercase;
          font-style: italic;
          color: #fff;
          padding-right: 3rem;
          margin: 0;
          text-rendering: optimizeLegibility;
          display: inline-flex;
          align-items: center;
          gap: 2rem;
        }

        .marquee-word {
          display: inline-block;
          border: 3px solid #fff;
          padding: 1.5rem 3.5rem;
          border-radius: 300px;
          transition: all 0.3s ease;
          cursor: pointer;
          text-decoration: none;
          color: #fff;
          text-transform: lowercase;
          font-style: italic;
        }

        .marquee-word:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: scale(1.05);
        }

        .contact-capsule {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 700;
          text-transform: lowercase;
          font-style: italic;
          color: #fff;
          border: 3px solid #fff;
          padding: 1.5rem 3.5rem;
          border-radius: 300px;
          transition: all 0.3s ease;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          white-space: nowrap;
        }

        .contact-capsule:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: scale(1.05);
        }

        /* Final Contact Section */
        .final-contact-section {
          background: #121212;
          padding: 8rem 2rem;
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3rem;
        }

        .final-contact-title {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: clamp(3rem, 8vw, 8rem);
          font-weight: 800;
          
          font-style: italic;
          color: #fff;
          text-align: center;
          margin: 0;
        }

        .final-contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          align-items: center;
        }

        .final-contact-item {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2.5vw, 2rem);
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .final-contact-item:hover {
          color: #fff;
        }

        @media (max-width: 768px) {
          .contact-marquee {
            padding: 2rem 0;
          }

          .final-contact-section {
            padding: 4rem 1rem;
          }
        }
      `}</style>

      <HamburgerMenu isAboutPage />
      <header className="about-header">
        <h1 className="about-portfolio-title">PORTAFOLIO <br /> DE <br />ENRIQUE <br /> GONZALEZ</h1>
      </header>

      <div className="about-page">
        {/* Grid Background */}
        <div className="about-grid-container">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="about-grid-column" />
          ))}
        </div>

        {/* Hero Section */}
        <section className="about-hero">
          {/* Desktop - Simple h1 */}
          <h1 className="about-hero-title about-hero-title-desktop">SOBRE MÍ</h1>

          {/* Mobile - Shuffle */}
          <div className="about-hero-title-mobile">
            <Shuffle
              text="SOBRE MÍ"
              tag="h1"
              className="about-hero-title"
              shuffleDirection="right"
              duration={0.35}
              stagger={5}
              threshold={0.1}
              triggerOnce={true}
            />
          </div>

          <p className="about-hero-description">
            Hola, soy un desarrollador full stack viviendo la suprema e interesante montaña rusa del desarrollo. Sin ser calvo aún.
          </p>

          {/* Scroll Indicator - Mobile Only */}
          <div className="about-scroll-indicator">
            <span className="about-scroll-text">Scroll</span>
            <div className="about-scroll-arrow"></div>
          </div>
        </section>

        {/* Content Section */}
        <section className="about-content-section">
          <div className="about-content-wrapper">
            {/* Text Content - 60% */}
            <div className="about-text-content">
              <div className="about-text-block">
                <h2 className="about-text-label">Enrique Gonzalez</h2>
                <p className="about-text-description">
                  Soy un Ingeniero de Software que cree que la tecnología debe ser invisible: si funciona perfecto y el usuario no se queja, he hecho bien mi trabajo.
                </p>
              </div>
              <div className="about-text-block">
                <h2 className="about-text-label">Enfoque</h2>
                <p className="about-text-description">
                  Como Full-stack con pasión por el Frontend, mi objetivo es que la arquitectura robusta del backend se traduzca en una experiencia visual, fluida y estética.
                </p>
              </div>
              <div className="about-text-block">
                <h2 className="about-text-label">Diferencial</h2>
                <p className="about-text-description">
                  Mi paso por empresas, agencias y hackathons me ha enseñado que el código es solo una herramienta; la verdadera solución es entender los objetivos del cliente y automatizar sus problemas.
                </p>
              </div>
            </div>

            {/* Masonry Grid - 40% */}
            <div className="about-masonry" ref={masonryRef}>
              <div className="about-masonry-inner">
                {isMobile ? (
                  <>
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/dakamobile.webp" alt="Daka" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0060.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/socialmobile.webp" alt="Social Room" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/atypicalmobile.webp" alt="Atypical" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/leapmobile.webp" alt="Leap" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0063.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                    {/* Repeat */}
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/dakamobile.webp" alt="Daka" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0060.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/socialmobile.webp" alt="Social Room" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/atypicalmobile.webp" alt="Atypical" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/leapmobile.webp" alt="Leap" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0063.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/daka.png" alt="Daka" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0060.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/socialroom.png" alt="Social Room" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/atypical.png" alt="Atypical" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/l4h.png" alt="L4H" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0063.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                    {/* Repeat */}
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/daka.png" alt="Daka" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0060.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/socialroom.png" alt="Social Room" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/atypical.png" alt="Atypical" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 2' }}>
                      <Image src="/l4h.png" alt="L4H" fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="about-masonry-item" style={{ gridRow: 'span 1' }}>
                      <Image src="/IMG-20250226-WA0063.jpg" alt="Personal" fill style={{ objectFit: 'cover' }} />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="about-skills-section">
          {/* Frontend Card */}
          <div className="skill-card">
            <div className="skill-card-header">
              <h3 className="skill-card-title">Frontend</h3>
              <p className="skill-card-subtitle">Tecnologías del lado del cliente</p>
            </div>
            <div className="skill-carousel">
              <LogoLoop
                logos={[
                  { node: <TechLogo iconGray={<SiTypescript color="#929292ff" size={64} />} iconColor={<SiTypescript color="#3178C6" size={64} />} name="TypeScript" />, title: 'TypeScript' },
                  { node: <TechLogo iconGray={<SiHtml5 color="#929292ff" size={64} />} iconColor={<SiHtml5 color="#E34F26" size={64} />} name="HTML" />, title: 'HTML' },
                  { node: <TechLogo iconGray={<FaCss3Alt color="#929292ff" size={64} />} iconColor={<FaCss3Alt color="#1572B6" size={64} />} name="CSS" />, title: 'CSS' },
                  { node: <TechLogo iconGray={<TbBrandReactNative color="#929292ff" size={64} />} iconColor={<TbBrandReactNative color="#61DAFB" size={64} />} name="React Native" />, title: 'React Native' },
                  { node: <TechLogo iconGray={<SiFlutter color="#929292ff" size={64} />} iconColor={<SiFlutter color="#02569B" size={64} />} name="Flutter" />, title: 'Flutter' },
                  { node: <TechLogo iconGray={<SiVuedotjs color="#929292ff" size={64} />} iconColor={<SiVuedotjs color="#4FC08D" size={64} />} name="Vue.js" />, title: 'Vue.js' },
                  { node: <TechLogo iconGray={<SiNextdotjs color="#929292ff" size={64} />} iconColor={<SiNextdotjs color="#929292ff" size={64} />} name="Next.js" />, title: 'Next.js' },
                ]}
                speed={50}
                direction="left"
                logoHeight={64}
                gap={48}
                pauseOnHover
                scaleOnHover
              />
            </div>
          </div>

          {/* Backend Card */}
          <div className="skill-card">
            <div className="skill-card-header">
              <h3 className="skill-card-title">Backend</h3>
              <p className="skill-card-subtitle">Arquitectura y lógica del servidor</p>
            </div>
            <div className="skill-carousel">
              <LogoLoop
                logos={[
                  { node: <TechLogo iconGray={<SiPhp color="#929292ff" size={64} />} iconColor={<SiPhp color="#777BB4" size={64} />} name="PHP" />, title: 'PHP' },
                  { node: <TechLogo iconGray={<SiNodedotjs color="#929292ff" size={64} />} iconColor={<SiNodedotjs color="#339933" size={64} />} name="Node.js" />, title: 'Node.js' },
                  { node: <TechLogo iconGray={<SiLaravel color="#929292ff" size={64} />} iconColor={<SiLaravel color="#FF2D20" size={64} />} name="Laravel" />, title: 'Laravel' },
                ]}
                speed={50}
                direction="left"
                logoHeight={64}
                gap={48}
                pauseOnHover
                scaleOnHover
              />
            </div>
          </div>

          {/* Ecosystem Card */}
          <div className="skill-card">
            <div className="skill-card-header">
              <h3 className="skill-card-title">Ecosystem</h3>
              <p className="skill-card-subtitle">Plataformas y soluciones rápidas</p>
            </div>
            <div className="skill-carousel">
              <LogoLoop
                logos={[
                  { node: <TechLogo iconGray={<SiShopify color="#929292ff" size={64} />} iconColor={<SiShopify color="#7AB55C" size={64} />} name="Shopify" />, title: 'Shopify' },
                  { node: <TechLogo iconGray={<SiWordpress color="#929292ff" size={64} />} iconColor={<SiWordpress color="#21759B" size={64} />} name="WordPress" />, title: 'WordPress' },
                  { node: <TechLogo iconGray={<SiVercel color="#929292ff" size={64} />} iconColor={<SiVercel color="#000000" size={64} />} name="Vercel" />, title: 'Vercel' },
                ]}
                speed={50}
                direction="left"
                logoHeight={64}
                gap={48}
                pauseOnHover
                scaleOnHover
              />
            </div>
          </div>

          {/* Infrastructure Card */}
          <div className="skill-card">
            <div className="skill-card-header">
              <h3 className="skill-card-title">Infrastructure</h3>
              <p className="skill-card-subtitle">Base de datos y DevOps</p>
            </div>
            <div className="skill-carousel">
              <LogoLoop
                logos={[
                  { node: <TechLogo iconGray={<SiPostgresql color="#929292ff" size={64} />} iconColor={<SiPostgresql color="#4169E1" size={64} />} name="PostgreSQL" />, title: 'PostgreSQL' },
                  { node: <TechLogo iconGray={<SiDocker color="#929292ff" size={64} />} iconColor={<SiDocker color="#2496ED" size={64} />} name="Docker" />, title: 'Docker' },
                  { node: <TechLogo iconGray={<FaAws color="#929292ff" size={64} />} iconColor={<FaAws color="#FF9900" size={64} />} name="AWS" />, title: 'AWS' },
                  { node: <TechLogo iconGray={<SiLinux color="#929292ff" size={64} />} iconColor={<SiLinux color="#FCC624" size={64} />} name="Linux" />, title: 'Linux' },
                  { node: <TechLogo iconGray={<SiNginx color="#929292ff" size={64} />} iconColor={<SiNginx color="#009639" size={64} />} name="Nginx" />, title: 'Nginx' },
                  { node: <TechLogo iconGray={<SiApachejmeter color="#929292ff" size={64} />} iconColor={<SiApachejmeter color="#D22128" size={64} />} name="JMeter" />, title: 'JMeter' },
                  { node: <TechLogo iconGray={<SiSupabase color="#929292ff" size={64} />} iconColor={<SiSupabase color="#3ECF8E" size={64} />} name="Supabase" />, title: 'Supabase' },
                ]}
                speed={50}
                direction="left"
                logoHeight={64}
                gap={48}
                pauseOnHover
                scaleOnHover
              />
            </div>
          </div>
        </section>

        {/* Contact Marquee Section */}
        <section className="contact-marquee">
          {/* Desktop version - GSAP animated */}
          <div className="contact-marquee-desktop">
            <div className="contact-marquee-track" ref={marqueeTrackRef}>
              <h2 className="marquee-text">
                <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="marquee-word">contáctame</a>
                <span>—</span>
                <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="marquee-word">contáctame</a>
                <span>—</span>
              </h2>
              <h2 className="marquee-text" aria-hidden="true">
                <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="marquee-word">contáctame</a>
                <span>—</span>
                <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="marquee-word">contáctame</a>
                <span>—</span>
              </h2>
              <h2 className="marquee-text" aria-hidden="true">
                <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="marquee-word">contáctame</a>
                <span>—</span>
                <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="marquee-word">contáctame</a>
                <span>—</span>
              </h2>
            </div>
          </div>

          {/* Mobile version - LogoLoop optimized */}
          <div className="contact-marquee-mobile">
            <LogoLoop
              logos={[
                { 
                  node: <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="contact-capsule">contáctame</a>, 
                  title: 'Contáctame' 
                },
                { 
                  node: <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="contact-capsule">contáctame</a>, 
                  title: 'Contáctame' 
                },
                { 
                  node: <a href="https://wa.me/584144003697" target="_blank" rel="noopener noreferrer" className="contact-capsule">contáctame</a>, 
                  title: 'Contáctame' 
                },
              ]}
              speed={30}
              direction="left"
              gap={48}
              pauseOnHover
            />
          </div>
        </section>

        {/* Final Contact Section */}
        <section className="final-contact-section">
          <h2 className="final-contact-title">Listo para crear algo?</h2>
          <div className="final-contact-details">
            <a href="mailto:enriquealfonzo123@gmail.com" className="final-contact-item">
              enriquealfonzo123@gmail.com
            </a>
            <a href="tel:+584144003697" className="final-contact-item">
              +58 414 400 3697
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
