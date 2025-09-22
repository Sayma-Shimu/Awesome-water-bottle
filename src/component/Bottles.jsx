import React, { use, useState } from 'react'
import SingleBottle from './SingleBottle';

const Bottles = ({ bottlePromise }) => {
  const [cart, setCart] = useState([]);
  const bottles = use(bottlePromise);
  // console.log(bottles);

  const handleAddToCart = (bottle)=>{
    // console.log('bottle added to the cart', bottle);

    const newCart = [...cart, bottle];
    setCart(newCart)
    
  }

  return (
    <div className='w-10/12 mx-auto'>
      <h3>Bottles: {bottles.length}</h3>
      <p>Added to cart: {cart.length}</p>

     <div className='grid grid-cols-3 gap-4'>
       {
        bottles.map(bottle => <SingleBottle
          key={bottle.id}
          handleAddToCart = {handleAddToCart}
          bottle={bottle}></SingleBottle>)
      }
     </div>
    </div>
  )
}

export default Bottles