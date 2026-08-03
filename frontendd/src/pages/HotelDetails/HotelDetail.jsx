import React from 'react'
import FooterComponent  from "../../component/CommonComponent/FooterComponent/FooterComponent"
import NavBar from '../../component/CommonComponent/NavBarComponent/NavBar'
import MainComponent from '../../component/HotelDetailsComponent/MainComponent'

const HotelDetail = () => {
    
  return (
    <div id='root'>
    <NavBar/>
    <MainComponent/>
    <FooterComponent/>

    </div>
  )
}

export default HotelDetail
