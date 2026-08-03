import React from 'react'
import DetailWrapperLeft from './DetailWrapperLeft'
import DetailWrapperRight from './DetailWrapperRight'
import './DetailWrapper.css'

const DetailWrapper = ({property}) => {
  return (
    React.createElement(
      'div',
      { className: 'details-wrapper' },

      //left side
      React.createElement(DetailWrapperLeft, {property} ),
      //Right side
      React.createElement(DetailWrapperRight, {property} )    
    )
  )
}

export default DetailWrapper
