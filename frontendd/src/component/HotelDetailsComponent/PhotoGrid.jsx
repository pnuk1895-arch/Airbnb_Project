import React from 'react'
import './PhotoGrid.css'

const PhotoGrid = ({property}) => {
  return (
      // ---------- photo grid ----------
      React.createElement(
        'div',
        { className: 'photo-grid' },
        // main large image
        React.createElement('div', { className: 'main-img' },
          React.createElement('img', { src: property.images[0], alt: 'main property' })
        ),
        // secondary images (4 small, but we show 4 items with grid)
        property.images.slice(1).map((img, idx) =>
          React.createElement('div', { key: idx, className: 'grid-item' },
            React.createElement('img', { src: img, alt: `property view ${idx + 1}` })
          )
        )
      )
  )
}

export default PhotoGrid