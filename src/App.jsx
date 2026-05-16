import { useState } from 'react';
import CartDetails from './CartDetails';
import './App.css';

const fruits = [
  { id: 1, name: 'Apple', price: '₹250/kg', img: '/apple.webp' },
  { id: 2, name: 'Banana', price: '₹50/kg', img: '/banana.jpg' },
  { id: 3, name: 'Mango', price: '₹200/kg', img: '/mango.jpg' },
  { id: 4, name: 'Orange', price: '₹120/kg', img: '/orange.jpg' },
  { id: 5, name: 'Grapes', price: '₹180/kg', img: '/grapes.jpg' },
  { id: 6, name: 'Pineapple', price: '₹45/kg', img: '/pine apple.jpg' },
  { id: 7, name: 'Watermelon', price: '₹40/kg', img: '/watermelon.webp' },
  { id: 8, name: 'Papaya', price: '₹60/kg', img: '/papaya.jpg' },
];

function App() {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [showBill, setShowBill] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const addToCart = (fruit) => {
    const exists = cart.find((item) => item.id === fruit.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === fruit.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...fruit, quantity: 1 }]);
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setCustomer({ name: name.trim(), email: email.trim() });
  };

  const parsePrice = (price) => Number(price.replace(/[^\d]/g, '')) || 0;

  const handleLogout = () => {
    setCustomer(null);
    setShowBill(false);
    setCart([]);
    setName('');
    setEmail('');
  };

  const handleViewBill = () => {
    if (cart.length > 0) {
      setShowBill(true);
    }
  };

  const handleBackToShop = () => {
    setShowBill(false);
  };

  if (!customer) {
    return (
      <main className="login-page">
        <div className="login-card">
          <div className="login-badge">Customer Page</div>
          <h1>Hello, welcome to our fruit store</h1>
          <p>Sign in to explore the freshest fruit basket and shop delicious produce.</p>

          <form className="login-form" onSubmit={handleLogin}>
            <label>
              Name
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
              />
            </label>
            <button type="submit" className="primary-btn">
              Enter Store
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (showBill) {
    const billTotal = cart.reduce(
      (sum, item) => sum + item.quantity * parsePrice(item.price),
      0,
    );

    return (
      <main className="bill-page">
        <div className="bill-card">
          <div className="bill-header">
            <div>
              <p className="eyebrow">Final Bill</p>
              <h1>Order Summary</h1>
            </div>
            <button className="secondary-btn" onClick={handleBackToShop}>
              Back to Shop
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty-cart">No items were added yet.</p>
          ) : (
            <div className="bill-items">
              {cart.map((item) => {
                const itemTotal = item.quantity * parsePrice(item.price);
                return (
                  <div key={item.id} className="bill-row">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.quantity} × {item.price}</p>
                    </div>
                    <strong>₹{itemTotal}</strong>
                  </div>
                );
              })}
            </div>
          )}

          <div className="bill-total">
            <span>Total Price</span>
            <strong>₹{billTotal}</strong>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="page-shell">
      <header className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Welcome, {customer.name}</p>
          <h1>Fresh fruit basket, crafted just for you.</h1>
          <p className="hero-text">
            Shop premium apples, mangoes, berries, and more — all picked with care and delivered
            fresh.
          </p>
          <button className="primary-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
        <div className="hero-image" />
      </header>

      <section className="store-content">
        <div className="store-intro">
          <h2>Our Fruit Basket</h2>
          <p>Choose your favorites from a colorful selection of fresh fruit available today.</p>
        </div>

        <div className="store-grid">
          <div className="grid">
            {fruits.map((fruit) => (
              <article key={fruit.id} className="card">
                <div className="fruit-image">
                  <img src={fruit.img} alt={fruit.name} />
                </div>
                <div className="card-content">
                  <h3>{fruit.name}</h3>
                  <p>{fruit.price}</p>
                  <button onClick={() => addToCart(fruit)}>Add to Basket</button>
                </div>
              </article>
            ))}
          </div>

          <CartDetails cart={cart} setCart={setCart} onBill={handleViewBill} />
        </div>
      </section>
    </div>
  );
}

export default App;
