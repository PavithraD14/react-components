import React from 'react'

import Button from './Button'
import "./Hero.css";

function Hero() {
  return (
    <div className= "hero-container">
        <h1>Welcome to my portfolio</h1>
        <h5>Im a full stack developer</h5>
       <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero architecto harum necessitatibus natus accusantium cupiditate minus nihil, vitae quidem. Ratione corporis quibusdam sint iusto accusamus adipisci quis enim ipsam dolor.</p>
       <Button/>
    </div>
  )
}

export default Hero