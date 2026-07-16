import React from 'react'
import "./ListedHomeCard.css"

const ListedHomeCard = () => {
  return (
    <div className="ListedHomeCard">  
        <img src="https://a0.muscache.com/im/pictures/a641f479-37fd-4c1e-a187-269a5fdf77fc.jpg?im_w=960" alt="home image" />
        
        <p className='HomeName'>luxury Apartment</p>
        
        <div className='PandR'>
            <p>₹20,146/night</p>
            <p>★4.92</p>
        </div>
    </div>
  )
}

export default ListedHomeCard
