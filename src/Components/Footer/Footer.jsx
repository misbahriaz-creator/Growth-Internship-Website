import React from 'react'
import './Footer.css'

import { FaLinkedin } from "react-icons/fa6";
import { FaReddit } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

import logoimg from '../Images/logo.webp'
export default function Footer() {
  return (
    <div>

        <div className="fluid-container footerbg">
            <div className="row pdfoot">
                <div className="col-md-3 side1">
                    <img src={logoimg} alt="" />

                </div>
                <div className="col-md-3 side2">
                    <ul className='side23'>
                        <li>Privacy Policy</li>
                        <li>Terms of Services</li>
                        <li>Refunds & Cancellations</li>
                        <li>Shipping</li>
                    </ul>
                </div>
                <div className="col-md-3 side3">
                    
                    <ul className='side23'>
                        <li>Home</li>
                        <li>Blog</li>
                        <li>Contact</li>
                    </ul>
                </div>

            </div>

            <div className="col-md-12 linefooter">

            </div>







            <div className="row pdfoot2">
                <div className="col-md-3 side4">
                    Copyright @2024 Growthguy | All rights reserved.
                    

                </div>
                <div className="col-md-3 side2">
                    
                </div>
                <div className="col-md-3 side3">
                    <ul className='side34'>
                        <li><FaLinkedin /></li>
                        <li><FaReddit /></li>
                        <li><FaTwitter /></li>
                        <li><FaFacebook /></li>
                    </ul>
                </div>

            </div>
        </div>


    </div>
  )
}
