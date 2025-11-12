import React from "react";
import { useState } from "react";
import Data from "./Data";
import { FaShoppingCart } from "react-icons/fa";
import Cart from "./Cart";
import Product from "./Product";
import { Link } from "react-router-dom";
function Bookstore() {
  const [cart, setCart] = useState([]);

  function addToCart(id) {
    const item = Data.find((product) => product.id === id);
    if (!cart.some((product) => product.id === id)) {
      setCart([...cart, item]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((product) => product.id !== id));
  }
  return (
    <div className="p-10 max-w-6xl mx-auto min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-green-900 text-center">
          NewLeaf Bookstore 📚
        </h1>
        <div>
          <FaShoppingCart size={30} className="text-green-800 cursor-pointer" />
          {cart.length > 0 && (
            <span className="absolute top-6 right-0 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {cart.length}
            </span>
          )}
        </div>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-8 grid-rows-2">
        {Data.map((book) => (
          <Product
            key={book.id}
            {...book}
            inCart={cart.some((item) => item.id === book.id)}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}
      </div>
      <div className="mt-12">
        <Cart inCart={cart} removeFromCart={removeFromCart} />
      </div>
      <Link to="/" className="text-gray-600 cursor-pointer p-25">
        Don't have an account?
      </Link>
    </div>
  );
}

export default Bookstore;
