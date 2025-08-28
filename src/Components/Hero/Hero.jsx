import React, { useEffect, useState } from 'react'
import './Hero.css'
import heroimg from '../../assets/dsdad.jpg'
import heroimg2 from '../../assets/AFSAFSA.jpg'

export default function Hero() {
  const slides = [
    { img: heroimg, title: "WHERE CREATIVITY MEETS DATA TO TURN YOUR VISION INTO REAL RESULTS" },
    { img: heroimg2, title: "EMPOWERING BUSINESSES WITH BOLD STRATEGIES AND SMART EXECUTION" }
  ];

  const [curntIndex, setCurntIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurntIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="heroSection" id='Home'>
  {slides.map((slide, inx) => (
    <div
      key={inx}
      className={`heroSlide ${curntIndex === inx ? 'active' : ''}`}
      style={{ backgroundImage: `url(${slide.img})` }}
    >
      <h1>{slide.title}</h1>
      <button>Contact Us</button>
    </div>
  ))}
</div>

  )
}
