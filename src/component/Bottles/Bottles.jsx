/* eslint-disable react-hooks/set-state-in-effect */
import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './bottles.css'
import { addToStoredCart, getStoredCart } from '../../utils/localstorage';
import Cart from '../cart/Cart';

const Bottles = ({ bottlePromise }) => {

    const [cart, setCart] = useState([]);

    const bottles = use(bottlePromise);

    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart);
        addToStoredCart(bottle.id)
    }

    const handleRemoveBottle = (id) =>{
        const remainingBottleCart = cart.filter(bottle =>bottle.id !== id);
        setCart(remainingBottleCart)
    }

    useEffect(() => {
        const storedCartIds = getStoredCart();
        const storedCart = []
        
        storedCartIds.forEach(id => {
            const cartBottle = bottles.find(bottles => id === bottles.id);
            if(cartBottle){
                storedCart.push(cartBottle)
            }
        });
        // console.log(storedCart)
        setCart(storedCart);
    },
        [bottles])

    return (
        <div>
            <h3>Bottles: {bottles.length}</h3>
            <p>add to cart:{cart.length}</p>
            <Cart cart={cart} handleRemoveBottle={handleRemoveBottle}></Cart>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle
                        bottle={bottle}
                        handleAddToCart={handleAddToCart}
                        key={bottle.id}
                    ></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;