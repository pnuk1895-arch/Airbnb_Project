import React from 'react'
import './DetailWrapperLeft.css'

const DetailWrapperLeft = ({property}) => {
    return (
        // LEFT COLUMN
        React.createElement(
            'div',
            { className: 'property-info' },
            // title + host + location
            React.createElement('div', { className: 'property-title' },
                React.createElement('h1', null, property.title)
            ),
            React.createElement('div', { className: 'property-sub' },
                React.createElement('span', null,
                    React.createElement('i', { className: 'fas fa-star' }),
                    `${property.rating} · ${property.reviews} reviews`
                ),
                React.createElement('span', null,
                    React.createElement('i', { className: 'fas fa-location-dot' }),
                    property.location
                ),
                React.createElement('span', null,
                    React.createElement('i', { className: 'fas fa-flag' }),
                    'Report this listing'
                )
            ),
            // host badge
            React.createElement('div', { className: 'host-badge' },
                React.createElement('img', { src: property.hostImage, alt: 'host' }),
                React.createElement('div', null,
                    React.createElement('strong', null, property.host),
                    ' · Superhost'
                )
            ),

            React.createElement('hr', { className: 'divider' }),

            // highlights: guests, bedrooms, beds, baths
            React.createElement('div', { className: 'highlights' },
                React.createElement('div', { className: 'highlight-item' },
                    React.createElement('i', { className: 'fas fa-user-group' }),
                    React.createElement('div', null,
                        React.createElement('span', { className: 'label' }, 'Guests'),
                        React.createElement('span', { className: 'value' }, `${property.guests} guests`)
                    )
                ),
                React.createElement('div', { className: 'highlight-item' },
                    React.createElement('i', { className: 'fas fa-bed' }),
                    React.createElement('div', null,
                        React.createElement('span', { className: 'label' }, 'Bedrooms'),
                        React.createElement('span', { className: 'value' }, `${property.bedrooms} bedrooms`)
                    )
                ),
                React.createElement('div', { className: 'highlight-item' },
                    React.createElement('i', { className: 'fas fa-bed' }),
                    React.createElement('div', null,
                        React.createElement('span', { className: 'label' }, 'Beds'),
                        React.createElement('span', { className: 'value' }, `${property.beds} beds`)
                    )
                ),
                React.createElement('div', { className: 'highlight-item' },
                    React.createElement('i', { className: 'fas fa-shower' }),
                    React.createElement('div', null,
                        React.createElement('span', { className: 'label' }, 'Baths'),
                        React.createElement('span', { className: 'value' }, `${property.baths} baths`)
                    )
                )
            ),

            // description
            React.createElement('div', { className: 'description' },
                React.createElement('p', null, property.description)
            ),

            // amenities
            React.createElement('div', null,
                React.createElement('h3', { style: { fontWeight: 500, marginBottom: '0.5rem' } },
                    'What this place offers'
                ),
                React.createElement('div', { className: 'amenities-list' },
                    property.amenities.map((item, idx) =>
                        React.createElement('span', { key: idx },
                            React.createElement('i', { className: 'fas fa-check' }),
                            item
                        )
                    )
                ),
                React.createElement('div', { className: 'show-all-btn' },
                    'Show all 16 amenities →'
                )
            )
        )
    )
}

export default DetailWrapperLeft
