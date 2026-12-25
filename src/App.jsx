import { useState } from "react";

import Product from "./components/Product.jsx";
import Cart from "./components/Cart.jsx";
import Textarea from "./components/Textarea.jsx";

function App() {

  // State for shopping cart
  const [cart, setCart] = useState([]);

  // State for customer comments
  const [comment, setComment] = useState("");

  // Product details
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  // Add product to cart
  const addToCart = (product) => {

    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {

      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));

    } else {

      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);

    }
  };

  // Increase product quantity
  const increase = (id) => {

    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));

  };

  // Decrease product quantity
  const decrease = (id) => {

    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter((item) => item.quantity > 0));

  };

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="App">

      <h1>Shopping Cart Application</h1>

      <h2>Available Products</h2>

      {products.map((product) => (

        <Product
          key={product.id}
          name={product.name}
          price={product.price}
          addToCart={() => addToCart(product)}
        />

      ))}

      <Cart
        cart={cart}
        increase={increase}
        decrease={decrease}
        total={total}
      />

      <Textarea
        label="Additional Comments"
        placeholder="Enter your comments..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <p>Your Comment: {comment}</p>

    </div>
  );
}

export default App;