import { FaRegClock } from "react-icons/fa";
import { MdHealthAndSafety } from "react-icons/md";
import { FaUserDoctor } from "react-icons/fa6";

import About from '../About'

import './index.css'

function Hero() {
  return (
    <>
        <div className="hero-section">
            <div className="overlay">
                <div className="hero-content">
                <h3 className="subheading">THE BEST MEDICAL CENTER</h3>
                <h1 className="heading">
                    <span>Bringing Health</span> <br /> to life for the whole family.
                </h1>
                <button className="hero-btn">Discover More</button>
                </div>
            </div>
        </div>
        <div className='wcu-section'>
          <h1>Why Choose Us ?</h1>
          <ul className="wcu-list-container">
            <li className="wcu-list-item">
              <FaRegClock className="time-icon"/>
              <h4>24/7 Hours Service</h4>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </li>
            <li className="wcu-list-item">
              <MdHealthAndSafety className="time-icon"/>
              <h4>Health Consultation</h4>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </li>
            <li className="wcu-list-item">
              <FaUserDoctor className="time-icon"/>
              <h4>Search Doctor</h4>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </li>
          </ul>
        </div>
        <h1 className="about-us-heading"> About Us </h1>
        <About />
    </>
  )
}

export default Hero
