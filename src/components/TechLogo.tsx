"use client";
import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface TechLogoProps {
  iconGray: React.ReactNode;
  iconColor: React.ReactNode;
  name: string;
}

export const TechLogo: React.FC<TechLogoProps> = ({ iconGray, iconColor, name }) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const grayRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!itemRef.current || !tooltipRef.current || !grayRef.current || !colorRef.current) return;

    const handleMouseEnter = () => {
      gsap.to(tooltipRef.current, {
        opacity: 1,
        y: -5,
        duration: 0.3,
        ease: 'back.out(2)'
      });
      
      gsap.to(grayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      gsap.to(colorRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(tooltipRef.current, {
        opacity: 0,
        y: 0,
        duration: 0.2,
        ease: 'power2.in'
      });
      
      gsap.to(grayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      gsap.to(colorRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const element = itemRef.current;
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={itemRef} style={{ position: 'relative', display: 'inline-flex' }}>
      <div style={{ position: 'relative', width: '64px', height: '64px' }}>
        <div ref={grayRef} style={{ position: 'absolute', top: 0, left: 0, opacity: 1 }}>
          {iconGray}
        </div>
        <div ref={colorRef} style={{ position: 'absolute', top: 0, left: 0, opacity: 0 }}>
          {iconColor}
        </div>
      </div>
      <div ref={tooltipRef} className="tech-tooltip">
        {name}
      </div>
    </div>
  );
};
