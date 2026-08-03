import React from 'react'
import PhotoGrid from './PhotoGrid'
import DetailWrapper from './DetailWrapper'
import './MainComponent.css'

const MainComponent = () => {

  const property = {
    title: "Modern loft with panoramic view • Downtown",
    host: "Sophie & Alex",
    hostImage: "https://i.pravatar.cc/100?img=12",
    rating: 4.92,
    reviews: 128,
    location: "New York, NY",
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 1.5,
    description: "Enjoy breathtaking city views from this stylish loft. Exposed brick, high ceilings, and a fully equipped kitchen. Walk to galleries, cafes, and subway. Perfect for couples or small groups.",
    amenities: ["Wi-Fi", "Kitchen", "Washer", "Dryer", "Air conditioning", "Heating", "Workspace", "TV"],
    price: 189,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&h=300&fit=crop&crop=center"
    ]
  };

  return (
    React.createElement(
      "div",
      { className: 'allD' },
      React.createElement(
        'div',
        { className: 'airbnb-container' },
        React.createElement(PhotoGrid, { property }),
        React.createElement(DetailWrapper, { property })
      )
    )

  )
}

export default MainComponent
