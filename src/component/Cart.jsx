import React from 'react'

const Cart = ({ cart }) => {
    return (
        <div className='flex flex-wrap gap-2 mb-3 mt-3'>
            {
                cart.map(bottle => <div key={bottle.id}>
                    <img className='w-[100px] rounded' src={bottle.img} alt="" />
                </div>)
            }
        </div>
    )
}

export default Cart