import React, { useEffect, useRef } from "react";

import pdf from'../pdf/PResume.pdf';
import hero from '../components/data/hero.json'
import Typed from 'typed.js';





const Home=()=> {
   
  const typedRef =useRef(null)
  useEffect(() => {
    const options = {
      strings: [
        "Welcome to my profile",
        "My Name is Pushpendra T",
        "I'm ReactJS developer",
        "Web Developer(React JS)",
      ],
      typeSpeed: 50,
      backSpeed: 50,
      
    };

    const typed = new Typed(typedRef.current, options);

    return () => {
      typed.destroy();
    };
  }, []);
    
  return (
    <>
    <div className="container home" id="home">
      <div className="left" data-aos="fade-up-right" data-aos-duration="1000">
        <h1 ref={typedRef}></h1>
        <p className="intro-tagline">Passionate React Developer crafting modern, user-focused web experiences. Also deeply interested in product and project management, blending technical expertise with strategic thinking.</p>
        <a
          href={pdf}
          download="Resume.pdf"
          className="btn btn-outline-warning my-3" >
         Download Resume
        </a>
      </div>
      <div className="right">
        <div className="img" data-aos="fade-up-left" data-aos-duration="1000">
          <img src={`/assets/${hero.imgSrc}`} alt="hero" />
        </div>
      </div>
    </div>
  </>
  );
}

export default Home;
