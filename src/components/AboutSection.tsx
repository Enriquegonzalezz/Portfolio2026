"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const ABOUT_WORDS = ["ABOUT", "ME"];

const CARDS_TOP = [
  {
    id: "tl",
    label: "Experiencia",
    value: "3+",
    unit: "años",
    sub: "Proyectos freelance y empresas",
  },
  {
    id: "tr",
    label: "Stack",
    value: "Full",
    unit: "Stack",
    sub: "React · Next.js · Node · Postgres",
  },
];

const CARDS_BOTTOM = [
  {
    id: "bl",
    label: "Proyectos",
    value: "20+",
    unit: "entregados",
    sub: "Desde MVPs hasta producción",
  },
  {
    id: "br",
    label: "Enfoque",
    value: "UX",
    unit: "first",
    sub: "Diseño · Performance · Accesibilidad",
  },
];

export default function AboutSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Animación del título
      const words = sectionRef.current?.querySelectorAll(".about-word");
      const split = words?.length ? new SplitText(words, { type: "chars" }) : null;
      if (split) {
        gsap.from(split.chars, {
          y: -80,
          opacity: 0,
          stagger: { each: 0.04, from: "center" },
          ease: "back.out(1.7)",
          duration: 0.7,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }

      // Animación de entrada de las cards (desde las esquinas)
      const allCards = gsap.utils.toArray<HTMLElement>(".about-card");
      allCards.forEach((card) => {
        const id = card.dataset.id!;
        const yPercent = id === "tl" || id === "bl" ? -100 : 100;
        gsap.from(card, {
          yPercent,
          opacity: 0,
          ease: "expo.out",
          duration: 1,
          scrollTrigger: {
            trigger: ".about-split-wrapper",
            start: "top 80%",
          },
        });
      });

      // CENTER SPLIT: pin + separar top hacia arriba y bottom hacia abajo
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(topRef.current, { yPercent: -100, ease: "none" }, 0);
      tl.to(bottomRef.current, { yPercent: 100, ease: "none" }, 0);

      // Hide about-half-bottom completely after split animation
      tl.to(bottomRef.current, { visibility: "hidden", ease: "none" }, 1);

      return () => {
        if (split) split.revert();
      };
    },
    { scope: sectionRef }
  );

  const renderCard = (card: (typeof CARDS_TOP)[0]) => (
    <div key={card.id} className="about-card" data-id={card.id}>
      <span className="card-divider" />
      {(card.id === "tl" || card.id === "bl") && (
        <span className="card-divider card-divider-v" />
      )}
      <p className="card-label">{card.label}</p>
      <span className="card-value">{card.value}</span>
      <span className="card-unit">{card.unit}</span>
      <p className="card-sub">{card.sub}</p>
    </div>
  );

  return (
    <>
      <style>{`
        /* GSAP pin-spacer - debe estar debajo de project-card */
        .pin-spacer {
          z-index: 0 !important;
        }

        .about-section {
          width: 100vw;
          background-color: #000;
          color: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 4rem 0 0;
          position: relative;
          z-index: 1;
        }

        .about-heading {
          width: 100%;
          display: flex;
          justify-content: center;
         
        }

        .about-title {
          display: flex;
          gap: 1rem;
          font-family: 'Mango Grotesque', sans-serif;
          font-weight: 800;
          font-size: clamp(3rem, 10vw, 8rem);
          line-height: 1;
          text-transform: uppercase;
          margin: 0;
        }

        /* Wrapper que se pina */
        .about-split-wrapper {
          width: 100vw;
          height: 100vh;
          position: relative;
          flex-shrink: 0;
          z-index: 0;
          pointer-events: none;
        }

        /* Mitad superior — ocupa la mitad de arriba */
        .about-half-top {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 50%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          z-index: 1;
          pointer-events: none;
        }

        /* Mitad inferior */
        .about-half-bottom {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 50%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          z-index: 1;
          pointer-events: none;
        }

        .about-card {
          position: relative;
          display: flex;
          flex-direction: column;
          padding: 2.5rem 3rem;
          background: #000;
          border: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
          pointer-events: auto;
        }

        .about-card[data-id="tl"] { justify-content: flex-end; align-items: flex-end; text-align: right; }
        .about-card[data-id="tr"] { justify-content: flex-end; align-items: flex-start; text-align: left; }
        .about-card[data-id="bl"] { justify-content: flex-start; align-items: flex-end; text-align: right; }
        .about-card[data-id="br"] { justify-content: flex-start; align-items: flex-start; text-align: left; }

        .card-label {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 0.4rem;
        }

        .card-value {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: clamp(3.5rem, 7vw, 6rem);
          font-weight: 800;
          line-height: 0.9;
          color: #fff;
        }

        .card-unit {
          font-family: 'Mango Grotesque', sans-serif;
          font-size: clamp(1.2rem, 2.5vw, 2rem);
          font-weight: 800;
          color: rgba(255,255,255,0.45);
          margin-top: 0.15rem;
        }

        .card-sub {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.28);
          margin-top: 0.8rem;
          max-width: 20ch;
          line-height: 1.5;
        }

        .card-divider {
          position: absolute;
          background: rgba(255,255,255,0.07);
        }

        .about-card[data-id="tl"] .card-divider,
        .about-card[data-id="tr"] .card-divider {
          bottom: 0; left: 0; right: 0; height: 1px;
        }

        .about-card[data-id="tl"] .card-divider-v,
        .about-card[data-id="bl"] .card-divider-v {
          top: 0; right: 0; bottom: 0; width: 1px;
        }
      `}</style>

      <section className="about-section" ref={sectionRef}>
        <div className="about-heading">
          <h1 className="about-title">
            {ABOUT_WORDS.map((word, idx) => (
              <span className="about-word" key={idx}>{word}</span>
            ))}
          </h1>
        </div>

        {/* Este div es el que se pina */}
        <div className="about-split-wrapper" ref={wrapperRef}>
          <div className="about-half-top" ref={topRef}>
            {CARDS_TOP.map(renderCard)}
          </div>
          <div className="about-half-bottom" ref={bottomRef}>
            {CARDS_BOTTOM.map(renderCard)}
          </div>
        </div>
      </section>
    </>
  );
}