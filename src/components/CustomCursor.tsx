'use client';

import { useEffect } from 'react';

interface CursorProps {
  children: React.ReactNode;
}

export default function CustomCursor({ children }: CursorProps) {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cursor = document.getElementById('cursor');
      if (cursor && e.target) {
        const target = e.target as HTMLElement;
        
        setTimeout(() => {
          cursor.style.top = `${e.clientY}px`;
          cursor.style.left = `${e.clientX}px`;
        }, 50);

        if (target.id === "box") {
          cursor.classList.add("active");
        } else {
          cursor.classList.remove("active");
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <style jsx>{`
        * {
          cursor: none !important;
        }
        
        .cursor {
          position: fixed;
          height: 50px;
          width: 50px;
          background-color: #fff;
          border-radius: 100%;
          margin-left: -22px;
          margin-top: -22px;
          z-index: 1000;
          backdrop-filter: grayscale(1);
          mix-blend-mode: difference;
          pointer-events: none;
          transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .cursor.active {
          transform: scale(1.5);
        }
        
        @media (max-width: 768px) {
          * {
            cursor: auto !important;
          }
          
          .cursor {
            display: none;
          }
        }
      `}</style>
      
      <div className="cursor" id="cursor"></div>
      {children}
    </>
  );
}
