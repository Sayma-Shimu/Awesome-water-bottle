import React, { use, useState, useEffect } from 'react'
import SingleBottle from './SingleBottle';
import { addToStoreCart, getStoreCart } from '../utilities/localstorage';
import Cart from './Cart';


const Bottles = ({ bottlePromise }) => {
  const [cart, setCart] = useState([]);
  const bottles = use(bottlePromise);
  // console.log(bottles);


  //useEffect------------
  useEffect(() => {
    const storedCartIds = getStoreCart();
    // console.log(storedCartIds, bottles);


    const storedCart = [];

    for (const id of storedCartIds) {
      // console.log(id);
      const cartBottle = bottles.find(bottle => bottle.id === id);


      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }

console.log('stored cart', storedCart);
setCart(storedCart)


  }, [bottles])


  const handleAddToCart = (bottle) => {
    // console.log('bottle added to the cart', bottle);


    const newCart = [...cart, bottle];
    setCart(newCart);


    // save the bottle id in the storage-----
    addToStoreCart(bottle.id);

  }

  return (
    <div className='w-10/12 mx-auto'>
      <h3>Bottles: {bottles.length}</h3>
      <p>Added to cart: {cart.length}</p>

      <Cart cart = {cart}></Cart>

      <div className='grid grid-cols-3 gap-4'>
        {
          bottles.map(bottle => <SingleBottle
            key={bottle.id}
            handleAddToCart={handleAddToCart}
            bottle={bottle}></SingleBottle>)
        }
      </div>
    </div>
  )
}

export default Bottles