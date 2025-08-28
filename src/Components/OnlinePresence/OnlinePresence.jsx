import React, { useEffect, useRef, useState } from 'react'
import './OnlinePresence.css'
import img1 from '../../assets/sasaf.jpg'

export default function OnlinePresence() {
    const sectionRef = useRef(null);
      const [isVisible, setIsVisible] = useState(false);
    
      useEffect(() => {
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              setIsVisible(true);
              observer.unobserve(entries[0].target); 
            }
          },
          { threshold: 0.1 } 
        );
    
        if (sectionRef.current) {
          observer.observe(sectionRef.current);
        }
      }, []);
    
  return (
    <div className='OnlineSection'>
        <div className="online-section">
            <div className="overlay"></div>
            <div className="content">
                <h1 className="title">Empowering Your Online Presence with Saul Media Hub Services</h1>
            </div>
        </div>
        <div className={`cardOnlineSection ${isVisible ? 'show' : ''}`} ref={sectionRef}>
            <div className='textOnline'>
                <h1>Your all-in-one digital solution.</h1>
                <p>Our Video Editing team is here to bring your vision to life with high-quality video content that resonates with your audience. Trust our Web Development experts to build responsive and dynamic websites that reflect your brand identity and drive conversions.Maintaining a positive online reputation is crucial in todays digital landscape. Our ORM services help you manage and enhance your reputation, ensuring that your brand shines online. Elevate your marketing efforts with our Influencer Marketing services, where we connect you with influencers who can amplify your brand message to a wider audience.Our Social Media Management team takes the hassle out of managing your social platforms, creating engaging content and driving audience engagement. And if youre looking to refine your public speaking skills and make a lasting impact, our Public Speaking services will help you communicate with confidence and authority.</p>
            </div>
            <div className='imgOnline'>
                <img src={img1} alt="img" />
            </div>
        </div>
    </div>
  )
}
