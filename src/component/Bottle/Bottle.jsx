import React from 'react';
import './bottle.css'

const Bottle = ({bottle, handleAddToCart}) => {
    const {img, name, price, stock} = bottle;
    // console.log(bottle)
    return (
        <div className='card bottle'>
            <img src={img} alt="" />
            <h3>{name}</h3>
            <h3>${price}</h3>
            <h3>{stock} remaining</h3>
            <button className='bottle-btn' onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;