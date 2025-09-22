import React from 'react'

const SingleBottle = ({bottle, handleAddToCart}) => {
    // console.log(bottle);
    const {img, name, price, stock} = bottle;
    

  return (
    <div className='border-2 p-5 border-red-700 rounded-lg space-y-2'>
        <img className='w-[250px]' src={img} alt="" />
        <h3>{name}</h3>
        <p>${price}</p>
        <p>{stock} remainig</p>
        <button onClick={()=> handleAddToCart(bottle)} className='bg-blue-800 text-white rounded p-2 hover:bg-purple-900'>Buy Now</button>
    </div>
  )
}

export default SingleBottle