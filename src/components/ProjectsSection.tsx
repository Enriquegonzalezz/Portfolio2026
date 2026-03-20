"use client";
import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 1,
    name: "Tiendas Daka Ecommerce",
    description: "Me encargué de la totalidad del front responsivo con las funcionalidades clave en el backend como full-stack",
    tags: ["E-commerce", "Frontend", "Backend"],
    color: "#1a1a2e",
    url: "https://tiendasdaka.com",
    image: "/daka.png",
    imageMobile: "/dakamobile.webp",
  },
  {
    id: 2,
    name: "Social Room",
    description: "Me encargué de todo el desarrollo web del concepto de la empresa",
    tags: ["Web Development", "Full Stack"],
    color: "#0d1b2a",
    url: "https://socialroomagency.com",
    image: "/socialroom.png",
    imageMobile: "/socialmobile.webp",
  },
  {
    id: 3,
    name: "ATYPICAL",
    description: "Me encargué del front y infraestructura de datos",
    tags: ["Frontend", "Data Infrastructure"],
    color: "#1b1b2f",
    url: "https://atypicalccs.com",
    image: "/atypical.png",
    imageMobile: "/atypicalmobile.webp",
  },
  {
    id: 4,
    name: "L4H",
    description: "Me encargué del front y infraestructura de los datos",
    tags: ["Frontend", "Data Infrastructure"],
    color: "#16213e",
    url: "https://leap4humanity.com",
    image: "/l4h.png",
    imageMobile: "/leapmobile.webp",
  },
  {
    id: 5,
    name: "AUGE",
    description: "Me encargué de todo el desarrollo web del concepto de la empresa",
    tags: ["Web Development", "Full Stack"],
    color: "#0f3460",
    url: "https://augeve.com",
    image: "/Auge.png",
    imageMobile: "/auge.webp",
  },
];

export default function ProjectsSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Debug: detectar qué elemento está bloqueando Tiendas Daka
    const detectBlockingElement = (e: MouseEvent) => {
      const elementAtPoint = document.elementFromPoint(e.clientX, e.clientY);
      if (elementAtPoint) {
        const computedStyle = window.getComputedStyle(elementAtPoint);
        console.log('🔍 ELEMENTO ENCIMA DE TIENDAS DAKA:', {
          tagName: elementAtPoint.tagName,
          className: elementAtPoint.className,
          id: elementAtPoint.id,
          zIndex: computedStyle.zIndex,
          pointerEvents: computedStyle.pointerEvents,
          position: computedStyle.position,
          element: elementAtPoint
        });
      }
    };

    // Agregar listener después de un pequeño delay para asegurar que todo esté renderizado
    const timer = setTimeout(() => {
      document.addEventListener('mousemove', detectBlockingElement);
      console.log('🎯 Debug activado: mueve el mouse sobre Tiendas Daka para ver qué lo bloquea');
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousemove', detectBlockingElement);
    };
  }, []);

  useGSAP(() => {
    const track = trackRef.current;
    const outer = outerRef.current;
    if (!track || !outer) return;

    const refresh = () => {
      const totalWidth = track.scrollWidth - outer.offsetWidth;
      return totalWidth > 0 ? totalWidth : 0;
    };

    const tween = gsap.to(track, {
      x: () => -refresh(),
      ease: "none",
      scrollTrigger: {
        trigger: outer,
        start: "top top",
        end: () => `+=${refresh()}`,
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <>
      <style>{`
        .projects-outer {
          position: relative;
          z-index: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
        }

        .projects-track {
          display: flex;
          width: max-content;
          height: 100%;
          will-change: transform;
        }

        .projects-slide {
          position: relative;
          width: 100vw;
          height: 100vh;
          flex-shrink: 0;
          background: var(--blanquecino, #f5f5f0);
          overflow: hidden;
        }

        /* Grid de columnas — mismo que el hero */
        .projects-grid-bg {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: repeat(8, 1fr);
          pointer-events: none;
          z-index: 0;
        }

        .projects-grid-col {
          border-right: 1px solid #e3e3e3;
        }

        .projects-grid-col:last-child {
          border-right: none;
        }

        /* Contenido centrado con flex, sin fracciones de columna */
        .projects-slide-content {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 1.5rem 0 3rem 0;
          pointer-events: none;
        }

        .projects-slide-inner {
          width: clamp(320px, 70vw, 960px);
          display: flex;
          flex-direction: column;
          height: 100%;
          pointer-events: none;
        }

        .projects-heading {
          display: flex;
          flex-direction: column;
          line-height: 1;
          pointer-events: none;
          z-index: 1;
        }

        .projects-heading-sub {
          font-family: var(--font-playfair), 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 400;
          font-size: clamp(2rem, 5vw, 4rem);
          color: var(--negrote, #111);
         
        }

        .projects-heading-main {
          font-family: 'Mango Grotesque', var(--font-anton), sans-serif;
          font-weight: 800;
          font-size: clamp(3.5rem, 9vw, 12rem);
          text-transform: uppercase;
          color: var(--negrote, #111);
          margin: 0;
          letter-spacing: 0.03em;
          
        }

        .project-card {
          position: relative;
          width: 100%;
          flex: 1;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          min-height: 0;
          display: block;
          text-decoration: none;
          color: inherit;
          z-index: 9999;
          pointer-events: auto;
        }

        .project-card-placeholder {
          position: absolute;
          inset: 0;
          transition: transform 0.6s ease;
        }

        .project-card:hover .project-card-placeholder {
          transform: scale(1.03);
        }

        .project-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.8) 0%,
            rgba(0,0,0,0.1) 45%,
            transparent 100%
          );
        }

        .project-card-info {
          position: absolute;
          bottom: 0;
          left: 0;
          padding: 1.8rem 2rem;
        }

        .project-card-name {
          font-family: 'Mango Grotesque', sans-serif;
          font-weight: 800;
          font-size: clamp(1.8rem, 5.5vw, 6rem);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #fff;
          margin: 0 0 0.3rem;
        }

        .project-card-desc {
          font-size: 0.9rem;
          text-transform: uppercase;
          font-family: 'poppins', sans-serif;
          color: rgba(255,255,255,0.55);
          margin: 0;
        }

        /* Contador de slide */
        .projects-counter {
          position: absolute;
          bottom: 1.5rem;
          right: calc(100vw / 8);
          font-family: 'Mango Grotesque', sans-serif;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: rgba(0,0,0,0.3);
          z-index: 2;  
        }
      `}</style>

      <div className="projects-outer" id="projects" ref={outerRef}>
        <div className="projects-track" ref={trackRef}>
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="projects-slide">
              <div className="projects-grid-bg">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="projects-grid-col" />
                ))}
              </div>

              <div className="projects-slide-content">
                <div className="projects-slide-inner">
                  <div className="projects-heading">
                    <p className="projects-heading-sub">Selecciona un</p>
                    <h2 className="projects-heading-main">Proyecto</h2>
                  </div>

                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-card"
                  >
                    <div
                      className="project-card-placeholder"
                      style={{
                        backgroundImage: (isMobile ? project.imageMobile : project.image) 
                          ? `url(${isMobile ? project.imageMobile : project.image})` 
                          : `linear-gradient(135deg, ${project.color} 0%, #0f3460 100%)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div className="project-card-overlay" />
                    <div className="project-card-info">
                      <p className="project-card-name">{project.name}</p>
                      <p className="project-card-desc">{project.description}</p>
                    </div>
                  </a>
                </div>
              </div>

              <span className="projects-counter">
                {String(idx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
