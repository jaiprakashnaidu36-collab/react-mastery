import React from 'react';
import {useDispatch,useSelector} from 'react-redux'
import {DeleteCart, clear_cart, decrease , increase} from '../features/cart/cart'
function Cart() {
  // 1. useSelector() to get cart items from Redux store
  const state = useSelector((state) => state);
console.log("MY REDUX STATE IS:", state);

const items = state?.cart || [];

  // 2. useDispatch() for removeFromCart / increase / decrease
  const dispatch = useDispatch()
  const increase_ = (id)=>{
    dispatch(increase(id))
  }
  const decrease_ = (id) =>{
    dispatch(decrease(id))
  }
  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {items.length === 0 ? <p>Your cart is empty.</p> : null}

      <div className="cart-items">
        {items.map((item)=>(
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt="Product title" />
          <div className="item-details">
            <h3>{item.title}</h3>
            <p>{item.price}</p>
          </div>

          <div className="quantity-controls">
            <button onClick={()=>increase_(item.id)}>+</button>
            <span>{item.quantity}</span>
            <button onClick={()=>decrease_(item.id)}>-</button>
          </div>
          <button className="remove-btn" onClick={dispatch(DeleteCart(item.id))}>Remove</button>
        </div>
      ))}
      </div>

      <div className="cart-summary">
        <h2>Total: $0.00</h2>
        <button onClick={()=>dispatch(clear_cart())}>Clear Cart</button>
      </div>
    </div>
  );
}

export default Cart;
