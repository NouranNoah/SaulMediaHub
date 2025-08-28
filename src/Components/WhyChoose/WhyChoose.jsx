import React, { useEffect, useRef, useState } from 'react'
import './WhyChoose.css'
import img1 from '../../assets/dsdad.jpg'
export default function WhyChoose() {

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
    <div className={`WhyChooseSection ${isVisible ? 'show' : ''}`} ref={sectionRef}> 
      <div className='imgWhyChoose'>
        <img src={img1} alt="img" />
      </div>
      <div className='WhyChooseText'>
        <h1>Why Choose Us?</h1>
        <div className='rowChoose'>
            <div>01</div>
            <div className='textChoose'>
                <h3>Crafting Stunning Websites Tailored to Your Vision</h3>
                <p>Elevate your online presence with our expert web development services, bringing your ideas to life seamlessly.</p>
            </div>
        </div>
        <div className='rowChoose'>
            <div>02</div>
            <div className='textChoose'>
                <h3>Budget-Friendly Web Development Solutions That Dont Compromise Quality</h3>
                <p>Achieve your digital goals without breaking the bank. Our affordable web development options deliver exceptional results.</p>
            </div>
        </div>    
        <div className='rowChoose'>
            <div>03</div>
            <div className='textChoose'>
                <h3>Embrace the Future of Web Design with Our Innovative Solutions</h3>
                <p>Stay ahead of the curve by incorporating cutting-edge web development trends into your online platforms.</p>
            </div>
        </div>
      </div>
    </div>
  )
}
