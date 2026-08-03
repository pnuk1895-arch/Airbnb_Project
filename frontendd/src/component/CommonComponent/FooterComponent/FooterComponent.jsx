import React from 'react'
import "./FooterComponent.css"
import { LiaCopyrightSolid } from "react-icons/lia";
import { FaFacebook, FaRupeeSign,  FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"
import { RiGlobalLine } from "react-icons/ri";
import { LuDot } from "react-icons/lu";

const FooterComponent = () => {
  return (
    <div className='Footer'>
      <div className='upperFooter'>
        {/* SUPPORT  */}
        <div className='Support'>
          <h4>Support</h4>
          <p>Help Centre</p>
          <p>Get help with a safety issue</p>
          <p>AirCover</p>
          <p>Anti-discrimination</p>
          <p>Disability support</p>
          <p>Cancellation options</p>
          <p>Report neighbourhood concern</p>
        </div>
        {/* HOSTING  */}
        <div className='Hosting'>
          <h4>Hosting</h4>
          <p>Airbnb your home</p>
          <p>Airbnb your experience</p>
          <p>Airbnb your service</p>
          <p>Aircover for Hosts</p>
          <p>Hostig resources</p>
          <p>Community forum</p>
          <p>Join a free hosting class</p>
          <p>find a co-host</p>
          <p>Refer a host</p>
        </div>
        {/* AIRBNB  */}
        <div className='Airbnb'>
          <h4>Airbnb</h4>
          <p>2026 Summer Release</p>
          <p>Newsroom</p>
          <p>Careers</p>
          <p>Inverstors</p>
          <p>Airbnb.org emergency stays</p>
        </div>
      </div>
      <div className='lowerFooter'>
        <span className='terms_and_conditons'>
          <p><LiaCopyrightSolid className='icon' /> 2026 Airbnb,Inc.</p>
          <p><LuDot className='icon' /> Privacy</p>
          <p><LuDot className='icon' /> Terms</p>
          <p><LuDot className='icon'/> Company details</p>
        </span>
        <span className='social_media_handle'>
          <p><RiGlobalLine className='icon' /> English (IN)</p>
          <p><FaRupeeSign className='icon' />INR</p>
          <p><FaFacebook className='icon'/></p>
          <p><FaXTwitter className='icon'/></p>
          <p><FaInstagram className='icon'/></p>
        </span>
      </div>
    </div>
  )
}

export default FooterComponent
