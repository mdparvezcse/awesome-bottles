import React from 'react';
import './cart.css'

const Cart = ({cart, handleRemoveBottle}) => {
    
    return (
        <div className='card-container'>
            {
                cart.map(bottle =><div key={bottle.id}>
                    <img src={bottle.img} alt="" />
                    <button onClick={() => handleRemoveBottle(bottle.id)}>x</button>
                </div>)
            }
        </div>
    );
};

export default Cart;