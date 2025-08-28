import React, { useState } from 'react'
import './Newsupdates.css'
import img1 from '../../assets/free1.jpg'
import img2 from '../../assets/free2.jpg'
import img3 from '../../assets/free3.jpg'
import img4 from '../../assets/fre4.jpg'
import img5 from '../../assets/free5.jpg'

export default function Newsupdates() {
  const imgSlids = [
    {
      img: img1,
      title: 'The Art of Direct Mail: Reimagining Traditional Marketing in a Digital World',
      text: 'In a world dominated by digital marketing, direct mail may seem like a...'
    },
    {
      img: img2,
      title: 'Mastering the Art of Social Media Management: A Guide to Success',
      text: 'In today’s digital age, social media has become an indispensable...'
    },
    {
      img: img3,
      title: 'The Power of Online Reputation Management: Shaping Your Digital Narrative',
      text: 'Our services In today’s digital age, your online reputation can...'
    },
    {
      img: img4,
      title: 'The Art of Influence: Navigating the World of Influencer Marketing',
      text: 'In a digital age where social media reigns supreme, influencer marketing...'
    },
    {
      img: img5,
      title: 'The Journey of Crafting a Digital Masterpiece: A Story of Web Development',
      text: 'Once upon a time in the vast digital realm, a team of talented creators...'
    }
  ]
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setMessage("Please enter your email.");
    } else if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
    } else {
      setMessage("✅ Subscription successful! Thank you.");
      setEmail(""); 
    }
  };

  return (
    <div className='newsupdatesSection' id='blog'>
      <h1>NEWS & UPDATES</h1>
      <div className='slideContainer'>
        {imgSlids.map((item, index) => (
          <div key={index} className='slideBox'>
            <img src={item.img} alt="slide-img" />
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <p className='seeMore'>See More</p>
          </div>
        ))}
      </div>
      <div className='emailSection' id='contact'>
        <h1>Subscribe to our newsletter</h1>
        <div className='boxEmail'>

          <input type="email" 
          placeholder='Enter Your Email' 
          value={email}
          onChange={(e) => setEmail(e.target.value)} />

          <button onClick={handleSubscribe}>SUBSCRIBE</button>

        </div>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  )
}
