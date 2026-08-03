import React from 'react'
import './DetailWrapperRight.css'

const DetailWrapperRight = ({property}) => {
    return (
        // RIGHT COLUMN – booking card
        React.createElement(
            'div',
            { className: 'booking-card' },
            // price
            React.createElement('div', { className: 'price-row' },
                React.createElement('span', { className: 'price' }, `$${property.price}`),
                React.createElement('span', { className: 'night' }, 'night')
            ),
            // rating + reviews
            React.createElement('div', { className: 'rating-row' },
                React.createElement('span', { className: 'stars' },
                    React.createElement('i', { className: 'fas fa-star' }),
                    `${property.rating} · ${property.reviews} reviews`
                ),
                React.createElement('span', null,
                    React.createElement('i', { className: 'fa-regular fa-heart' })
                )
            ),
            // fake date picker
            React.createElement('div', { className: 'date-picker' },
                React.createElement('div', null,
                    React.createElement('div', { className: 'label-sm' }, 'Check-in'),
                    'Mar 15, 2026'
                ),
                React.createElement('div', null,
                    React.createElement('div', { className: 'label-sm' }, 'Checkout'),
                    'Mar 20, 2026'
                )
            ),
            // guest picker
            React.createElement('div', { className: 'guest-picker' },
                React.createElement('div', null,
                    React.createElement('div', { className: 'label-sm' }, 'Guests'),
                    '2 guests'
                ),
                React.createElement('i', { className: 'fas fa-chevron-down', style: { color: '#717171' } })
            ),
            // reserve button
            React.createElement('button', { className: 'reserve-btn' },
                React.createElement('i', { className: 'fas fa-arrow-right' }),
                'Reserve'
            ),
            React.createElement('div', { className: 'charge-note' },
                'You won\'t be charged yet'
            ),
            // extra items
            React.createElement('div', { className: 'report-item' },
                React.createElement('i', { className: 'fas fa-shield' }),
                'Free cancellation before Mar 10'
            ),
            React.createElement('div', { className: 'report-item' },
                React.createElement('i', { className: 'fas fa-clock' }),
                'Self check-in'
            ),
            React.createElement('div', { className: 'report-item', style: { borderBottom: 'none' } },
                React.createElement('i', { className: 'fas fa-flag' }),
                'Report this listing'
            )
        )
    )
}

export default DetailWrapperRight
