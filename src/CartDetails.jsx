import React from 'react';
import './CartDetails.css';

export default function CartDetails({ cart, setCart, onBill }) {
  const removeItem = (id) => setCart(cart.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.quantity * Number(item.price.replace(/[^\d]/g, '')),
    0,
  );

  return (
    <aside className="cart-panel">
      <div className="cart-header">
        <div>
          <p className="cart-label">Your Basket</p>
          <span>{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
        </div>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">Your basket is ready. Add fresh fruit to begin.</p>
      ) : (
        <div className="cart-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.img} alt={item.name} />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>{item.price}</p>
                <p>Qty: {item.quantity}</p>
              </div>
              <button className="remove-btn" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total">
        <div className="total-line">
          <span>Subtotal</span>
          <strong>₹{totalAmount}</strong>
        </div>
        <button className="clear-btn" onClick={clearCart} disabled={cart.length === 0}>
          Clear Basket
        </button>
        {onBill && (
          <button className="bill-btn" onClick={onBill} disabled={cart.length === 0}>
            View Bill
          </button>
        )}
      </div>
    </aside>
  );
}
