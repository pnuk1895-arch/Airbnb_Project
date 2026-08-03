import React from 'react'
import NavBar from '../../component/CommonComponent/NavBarComponent/NavBar';
import MainComponent from '../../component/HomeComponent/MainComponent';
import FooterComponent from '../../component/CommonComponent/FooterComponent/FooterComponent';
import { ToastContainer } from "react-toastify";

const HomePage = () => {

  return (

    <>

      <NavBar />
      <ToastContainer />

      <MainComponent />
      <FooterComponent />
    </>





  )

};

export default HomePage