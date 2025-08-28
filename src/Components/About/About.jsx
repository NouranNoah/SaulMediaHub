import React, { useEffect, useRef, useState } from 'react'
import './About.css'
import img1 from '../../assets/DSFA.jpg'
import img2 from '../../assets/ASFSDSA.jpg'

export default function About() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target); // مره واحده بس
        }
      },
      { threshold: 0.2 } // يبدأ لما 20% من السيكشن يظهر
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, []);

  return (
    <div className={`AboutSection ${isVisible ? 'show' : ''}`} ref={sectionRef} id='about'>
      <div className='textAbout'>
        <h1>About Us</h1>
        <p>
          Welcome to Saul Media Hub – Your One-Stop Solution for Digital Success!At Saul Media Hub, we offer a comprehensive range of services to elevate your online presence and drive success in the digital world. Our dedicated team of experts specializes in Direct Mail, User Experience (UX) Design, Video Editing, Web Development, Online Reputation Management (ORM), Influencer Marketing, Social Media Management, and Public Speaking.With our Direct Mail services, we help you reach your target audience effectively through personalized and impactful mail campaigns. Our UX Design services focus on creating seamless and engaging user experiences that drive customer satisfaction and loyalty.Looking to enhance your brand with compelling visuals?
        </p>
      </div>
      <div className='imgAbout'>
        <img src={img1} alt="img" />
        <img src={img2} style={{ marginLeft: '25%' }} alt="img" />
      </div>
    </div>
  )
}
