'use client';
import Image from "next/image";

export default function HeroSection() {

  return (
    <>
      <style>{`
        .hero {
          position: fixed;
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
          color: var(--negrote);
          text-align: start;
          z-index: 1;
        }

        header {
          position: relative;
          top: 0;
          left: 0;
          width: 100%;
          display: flex;
          align-items: flex-start;
          justify-content: flex-start;
          padding: 1rem;
          z-index: 2;
        }
          
        .hero-content {
            position: relative;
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
            
        .reveal-wrapper {
              overflow: hidden;
              display: block;
              line-height: 1.2;
        }
        
        .profile-image {
            position: absolute;
            top: 50%;
            left: 15%;
            transform: translate(-50%, -50%);

            height: auto;
            object-fit: cover;
            z-index: 4;
            border-radius: 8px;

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
        
        .line-2 {
            font-family: 'Playfair Display', serif;
            font-style: italic;
            font-size: 8.5vw;
            font-weight: 400;
            margin-bottom: 0;
            z-index: 3;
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
       
        
      `}</style>
      
      <div className="hero">
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
        <div className="hero-column"></div>
    </div>
        <header>
          <h1 className="PortfolioTitle">PORTFOLIO <br /> OF <br />ENRIQUE <br /> GONZALEZ</h1>
        </header>
        <div className="hero-content">
            <div className="services-text">
                <div className="reveal-wrapper"><b>¿Necesitas ayuda con tu website?</b></div>
                <div className="reveal-wrapper">hola! soy Kike desarrollador full-stack</div>
                <div className="reveal-wrapper">con mucho amor al frontend</div>
            </div>
            <Image src="/yowebduro.png" alt="Profile" width={500} height={860} className="profile-image" />
            <div className="hero-title">
                <div className="hero-row-1">
                    <div className="line-1 reveal-wrapper-hero">Front</div>
                    <div className="line-2 reveal-wrapper-hero">end</div>
                </div>
                <div className="line-3 reveal-wrapper-hero">Developer</div>
                
            </div>
        </div>
      
    </>
  );
}
