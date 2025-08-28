import React, { useEffect, useRef, useState } from 'react'
import './OurServices.css'
import img from '../../assets/free-mark-768x768.jpg'
export default function OurServices() {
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
    <div className={`OurServicesSection ${isVisible ? 'show' : ''}`} ref={sectionRef} id='services'>
        <h1>OUR SERVICES</h1>
      <div>
        <h3>OurServices</h3>
        <p>Direct Mail is a powerful marketing tool that allows businesses to reach their target audience directly through physical mail. With customizable designs and precise targeting options, businesses can create personalized and impactful campaigns to drive engagement and increase brand awareness.</p>
      </div>
      <div>
        <h3>User Experience (UX) Design</h3>
        <p>User Experience (UX) Design focuses on enhancing customer satisfaction and loyalty by improving the usability, ease of use, and pleasure provided in the interaction between the customer and the product. By implementing UX design, businesses can create intuitive and user-friendly interfaces that lead to increased customer engagement, and overall success in the digital landscape.</p>
      </div>
      <div className='imgOurServices'>
        <img src={img} alt="img" />
      </div>
      <div>
        <h3>Video Editing</h3>
        <p>Our professional video editing service offers high-quality editing to enhance your videos, making them visually appealing and engaging. From trimming and transitions to color correction and audio enhancement, we ensure your videos are polished and ready to captivate your audience.</p>
      </div>
      <div>
        <h3>Web Development</h3>
        <p>Our web development service offers customized solutions to help you create a professional and user-friendly online presence. With expertise in coding, design, and functionality, we ensure your website is responsive, secure, and optimized for performance to help you reach your online goals.</p>
      </div>
    </div>
  )
}
