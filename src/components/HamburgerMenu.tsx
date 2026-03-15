"use client";
import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import SplitText from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

interface HamburgerMenuProps {
  isAboutPage?: boolean;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ isAboutPage = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuCardRef = useRef<HTMLDivElement>(null);
  const menuLinksRef = useRef<HTMLUListElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const hoverTlRef = useRef<gsap.core.Timeline | null>(null);
  const initializedRef = useRef(false);

  useGSAP(() => {
    if (!menuCardRef.current || !menuLinksRef.current) return;
    if (initializedRef.current) return; // Prevenir re-ejecución
    initializedRef.current = true;

    // Ocultar menú durante preloader
    const menuContainer = document.querySelector('.menu-container');
    if (menuContainer) {
      gsap.set(menuContainer, { opacity: 0 });
      gsap.to(menuContainer, {
        opacity: 1,
        delay: 4,
        duration: 0.5,
        ease: 'power2.out'
      });
    }

    // Configuración inicial del estado cerrado
    gsap.set(menuCardRef.current, {
      display: 'none',
      opacity: 0,
      scale: 0.8,
      clipPath: 'circle(0% at 100% 0%)'
    });

    // Crear timeline pausada
    const tl = gsap.timeline({ paused: true });

    tl.to(menuCardRef.current, {
      display: 'flex',
      duration: 0
    })
    .to(menuCardRef.current, {
      opacity: 1,
      scale: 1,
      clipPath: 'circle(150% at 100% 0%)',
      duration: 0.6,
      ease: 'expo.out'
    })
    .from(menuLinksRef.current.children, {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.4,
      ease: 'power2.out'
    }, '-=0.3');

    // Asegurar que el timeline esté completamente pausado y en posición inicial
    tl.pause();
    tl.progress(0);
    tl.pause(); // Doble pause para asegurar
    
    timelineRef.current = tl;
    
    // Forzar estado cerrado después de crear timeline
    gsap.set(menuCardRef.current, {
      display: 'none',
      opacity: 0,
      scale: 0.8,
      clipPath: 'circle(0% at 100% 0%)'
    });

    // Setup hover effect con SplitText
    if (linkRef.current) {
      const textElement = linkRef.current.querySelector('.menu-link-text');
      
      if (textElement) {
        const split = new SplitText(textElement, { type: 'chars' });

        // Crear timeline para hover
        const hoverTl = gsap.timeline({ paused: true });
        
        // Animación cool con rotación, escala y color (solo entrada)
        hoverTl.to(split.chars, {
          y: -20,
          rotation: 360,
          scale: 1.3,
          color: '#ffffff',
          stagger: {
            each: 0.04,
            from: 'center'
          },
          duration: 0.6,
          ease: 'back.out(2)'
        })
        .to(split.chars, {
          y: 0,
          rotation: 0,
          scale: 1,
          color: 'var(--blanquecino, #f5f5f0)',
          stagger: {
            each: 0.04,
            from: 'center'
          },
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)'
        });

        hoverTlRef.current = hoverTl;
      }
    }
  }, []);

  const handleMouseEnter = () => {
    if (hoverTlRef.current) {
      hoverTlRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (hoverTlRef.current && linkRef.current) {
      // Resetear instantáneamente sin animación
      hoverTlRef.current.pause();
      hoverTlRef.current.progress(0);
      
      const textElement = linkRef.current.querySelector('.menu-link-text');
      if (textElement) {
        const chars = textElement.querySelectorAll('.char');
        gsap.set(chars, {
          y: 0,
          rotation: 0,
          scale: 1,
          color: 'var(--blanquecino, #f5f5f0)'
        });
      }
    }
  };

  const toggleMenu = () => {
    if (!timelineRef.current) return;
    
    if (isOpen) {
      timelineRef.current.reverse();
      setIsOpen(false);
    } else {
      timelineRef.current.play();
      setIsOpen(true);
    }
  };

  const handleLinkClick = () => {
    if (timelineRef.current) {
      timelineRef.current.reverse();
      setIsOpen(false);
    }
  };

  return (
    <>
      <style>{`
        .menu-container {
          position: fixed;
          top: 3rem;
          right: 4rem;
          z-index: 10000;
        }

        .menu-toggle {
          font-family: 'Mango Grotesque', sans-serif;
          font-weight: 800;
          font-size: 3rem;
          text-transform: uppercase;
          letter-spacing: 0.01em;
          background-color: #fff;
          color: #000;
          padding: 0.6rem 0.5rem 0.2rem 0.5rem;
          cursor: pointer;
          border: none;
          line-height: 0.8;
          border-radius: 8px;
          transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }

        .menu-toggle:hover {
          background-color: #000;
          color: #fff;
          transform: scale(1.05);
        }

        .menu-close {
          position: absolute;
          top: 2rem;
          right: 2rem;
          width: 50px;
          height: 50px;
          background: transparent;
          border: 2px solid var(--blanquecino, #f5f5f0);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 10001;
        }

        .menu-close:hover {
          background: var(--blanquecino, #f5f5f0);
          transform: rotate(90deg);
        }

        .menu-close::before,
        .menu-close::after {
          content: '';
          position: absolute;
          width: 20px;
          height: 2px;
          background: var(--blanquecino, #f5f5f0);
          transition: background 0.3s ease;
        }

        .menu-close:hover::before,
        .menu-close:hover::after {
          background: var(--negrote, #111);
        }

        .menu-close::before {
          transform: rotate(45deg);
        }

        .menu-close::after {
          transform: rotate(-45deg);
        }

        .menu-card {
          position: fixed;
          top: 1rem;
          right: 1rem;
          width: 360px;
          height: 360px;
          background: var(--negrote, #111);
          display: flex;
          align-items: center;
          justify-content: center;
          transform-origin: top right;
          z-index: 9999;
          border-radius: 32px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        @media (max-width: 1024px) {
          .menu-card {
            width: 100vw;
            height: 100vh;
            top: 0;
            right: 0;
            border-radius: 0;
            border: none;
          }
        }

        .menu-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .menu-links li {
          text-align: center;
        }

        .menu-links a {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: 4rem;
          font-weight: 800;
          text-transform: uppercase;
          color: var(--blanquecino, #f5f5f0);
          text-decoration: none;
          display: inline-block;
          position: relative;
        }

        .menu-link-text {
          display: inline-block;
        }

        @media (max-width: 1024px) {
          .menu-links a {
            font-size: clamp(3rem, 8vw, 8rem);
          }
        }


        @media (max-width: 1024px) {
          .menu-container {
            top: 1rem;
            right: 1rem;
          }
        }

        @media (max-width: 768px) {
          .menu-container {
            top: 1.5rem;
            right: 1.5rem;
          }

          .menu-toggle {
            font-size: 2rem;
            padding: 0.5rem 0.4rem 0.15rem 0.4rem;
          }
        }
      `}</style>

      <nav className="menu-container">
        <button 
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          Menu
        </button>

        <div className="menu-card" ref={menuCardRef}>
          <button 
            className="menu-close"
            onClick={toggleMenu}
            aria-label="Close menu"
          />
          <ul className="menu-links" ref={menuLinksRef}>
            <li>
              <a 
                href={isAboutPage ? "/" : "/about"}
                onClick={handleLinkClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                ref={linkRef}
              >
                <span className="menu-link-text">{isAboutPage ? "Inicio" : "Sobre Mí"}</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default HamburgerMenu;
