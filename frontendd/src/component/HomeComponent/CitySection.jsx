import React from 'react'
import ListedHomeCard from './ListedHomeCard'
import "./CitySection.css"

const CitySection = () => {
  return (
    <section className='citySection'>
        <h1>Popular city in delhi</h1>
        <div className='cityCard'> 
            <ListedHomeCard></ListedHomeCard>
            <ListedHomeCard></ListedHomeCard>
            <ListedHomeCard></ListedHomeCard>
            <ListedHomeCard></ListedHomeCard>
            <ListedHomeCard></ListedHomeCard>
            <ListedHomeCard></ListedHomeCard>
        </div> 
    </section>
    
  )
}

export default CitySection
