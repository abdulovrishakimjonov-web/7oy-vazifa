import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Cart = () => {
  const { cart, increment, decrement, removeData, totalPrice } =
    useContext(AppContext);

  return (
    <div className="p-6">
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between mb-4 border p-3">
          <h2>{item.title}</h2>

          <div className="flex gap-3">
            <button onClick={() => decrement(item.id)}>-</button>
            <span>{item.count}</span>
            <button onClick={() => increment(item.id)}>+</button>
          </div>

          <p>${item.price * item.count}</p>

          <button onClick={() => removeData(item.id)} className="text-red-600">
            Delete
          </button>
        </div>
      ))}

      <h1 className="text-2xl font-bold mt-6">
        Total: ${totalPrice}
      </h1>
    </div>
  );
};

export default Cart;
