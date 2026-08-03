import React from 'react'
import "./ListedHomeCard.css"
import { useNavigate } from 'react-router-dom'

const ListedHomeCard = () => {

  const Navigate=useNavigate()

  function handleDetail(){
    Navigate("/homeDetail")
  }
  

  return (
    <div className="ListedHomeCard" onClick={handleDetail}>  
        <img src="https://a0.muscache.com/im/pictures/a641f479-37fd-4c1e-a187-269a5fdf77fc.jpg?im_w=960" alt="home image" />
        <div className='homeTitle'>
          <p className='HomeName'>luxury Apartment</p>
        
          <div className='PandR'>
              <p>₹20,146/night</p>
              <p>★4.92</p>
          </div>
        </div>
        
    </div>
  )
}

export default ListedHomeCard
