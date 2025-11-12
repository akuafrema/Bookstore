import React from "react";
import CartItem from "./CartItem";

function Cart(props) {
    const calculateTotal = (items) => {
        let total = 0;
        for (let i = 0; i < items.length; i++) {
            total += Number(items[i].price);
        }
        return total;
    };
    return (
        <div className="py-4 px-4 bg-green-100 rounded-3xl shadow-xl">
            <div className="text-center font-bold font-sans px-4">
                <h2> Cart </h2>
            </div>
            <div>
                 {props.inCart.map((item) => (
                <CartItem
                  removeFromCart={props.removeFromCart}
                  key={item.id}
                  {...item}
                />
            ))}
            <div className="font-bold mt-5"> 
               Total: {calculateTotal(props.inCart)} GHC
            </div>
            </div>
        </div>
    );
}

export default Cart;   