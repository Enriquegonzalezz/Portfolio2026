'use client';
import gsap from "gsap";
import SplitText from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useRef, useState, useEffect } from "react";

gsap.registerPlugin(SplitText);

export default function Preloader() {
  const articleRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLHeadingElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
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
    // Counter dinámico
    function startLoader() {
      if (counterRef.current) {
        let currentValue = 0;
        
        function updateCounter() {
          // En mobile, ocultar el texto antes (90-95%)
          const hideTextThreshold = isMobile ? 90 : 100;
          
          if (currentValue >= hideTextThreshold && articleRef.current && !articleRef.current.classList.contains('hidden')) {
            gsap.to(articleRef.current, {
              y: -70,
              opacity: 0,
              duration: 0.5,
              ease: "power2.inOut"
            });
            articleRef.current.classList.add('hidden');
          }
          
          if (currentValue === 100) {
            // Animar opacity a 0 cuando llega a 100%
            gsap.to(counterRef.current!, {
              y: -70,
              opacity: 0,
              duration: 0.7,
              ease: "power2.inOut"
            });
            return;
          }
          
          currentValue += Math.floor(Math.random() * 10) + 1;
          if (currentValue > 100) currentValue = 100;
          
          counterRef.current!.textContent = currentValue + "%";
          
          let delay = Math.floor(Math.random() * 200) + 50;
          setTimeout(updateCounter, delay);
        }
        
        updateCounter();
      }
    }

    // Iniciar el counter
    startLoader();

    // Usar SplitText para separar en letras
    if (articleRef.current) {
      const splitText = new SplitText(articleRef.current, { 
        type: "chars", 
        charsClass: "char" 
      });

      // Animar letras con GSAP
      gsap.fromTo(splitText.chars, 
        {
          y: 100,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out"
        }
      );
    }

    // Animar counter con GSAP
    if (counterRef.current) {
      gsap.to(counterRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.25,
        ease: "power4.inOut"
      });
    }

    // Animar barras - salida para revelar hero
    if (barsRef.current) {
      const bars = barsRef.current.children;

      // Primero mostrar las barras
      gsap.set(bars, { scaleY: 1, transformOrigin: "bottom" });

      // Luego hacerlas salir hacia arriba desde el bottom con stagger
      gsap.to(bars, {
        scaleY: 0,
        duration: 1.2,
        delay: 2.5,
        stagger: {
          amount: 0.3
        },
        ease: "power4.inOut",
        transformOrigin: "bottom"
      });
    }

    // Ocultar completamente el preloader después de las animaciones (sin efecto visible)
    const preloaderContainer = document.querySelector('.preloader');
    if (preloaderContainer) {
      gsap.to(preloaderContainer, {
        delay: 4,
        duration: 0,
        onComplete: () => {
          gsap.set(preloaderContainer, {
            display: 'none',
            pointerEvents: 'none',
            visibility: 'hidden'
          });
        }
      });
    }

    // Animar h1 del hero (cuando exista)
    gsap.from("h1", {
      delay: 3,
      y: 700,
      stagger: {
        amount: 0.5
      },
      ease: "power4.inOut"
    });

    // Animar hero section (cuando exista)
    gsap.from(".hero", {
      delay: 3,
      y: 400,
      duration: 2,
      ease: "power4.inOut"
    });
  }, { scope: articleRef });

  return (
    <>
      <style>{`
        .preloader {
          position: fixed;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 9999;
        }

        .preloader article {
          font-family: 'Mango Grotesque', sans-serif;
          text-transform: uppercase;
          z-index: 10001;
          color: var(--blanquecino);
          position:fixed;
          width:100%;
          height:100%;
          display:flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-size: clamp(1.5rem, 4vw, 4rem);
          font-family: 'Mango Grotesque', sans-serif;
          gap: 1.5rem;
          padding: 0 1rem;
          text-align: center;
        }

        .preloader-divider {
          width: clamp(3em, 4em, 5em);
          height: 2px;
          background: var(--blanquecino);
        }

        .counter {
          position:fixed;
          width:100%;
          height:100%;
          display:flex;
          align-items: flex-end;
          justify-content: flex-end;
          font-size: clamp(4rem, 12vw, 12rem);
          font-family: 'Mango Grotesque', sans-serif;
          z-index: 10001;
          padding: 2rem 3rem;
          color: var(--blanquecino);
        }

        .overlay {
          position: fixed;
          width: 100vw;
          height: 100vh;
          background:transparent;
          z-index: 10000;
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          pointer-events: auto;
        }

        .bar {
          width: 12.5vw;
          height: 100vh;
          background: var(--negrote);
          border-right: 1px solid #9c9c9c60;
        }

        .bar:last-child {
          border-right: none;
        }

        @media (max-width: 768px) {
          .overlay {
            grid-template-columns: repeat(4, 1fr);
          }

          .preloader article {
            font-size: clamp(1.2rem, 5vw, 2rem);
            gap: 1rem;
          }

          .counter {
            font-size: clamp(3rem, 15vw, 8rem);
            padding: 1rem 1.5rem;
          }

          .bar {
            width: 25vw;
          }
        }
      `}</style>
      
      <div className="preloader">
        <article ref={articleRef}>
          <span> tienes un diseño?</span>
          <div className="preloader-divider"></div>
          <span>yo lo desarrollo</span>
        </article>
        <h1 className="counter" ref={counterRef}>0%</h1>

        <div className="overlay" ref={barsRef}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>
    </>
  );
}
