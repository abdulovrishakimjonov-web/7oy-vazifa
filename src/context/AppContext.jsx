import { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ✅ LocalStorage dan o‘qish
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [like, setLike] = useState(
    JSON.parse(localStorage.getItem("like")) || []
  );

  // ✅ LocalStorage ga yozish
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("like", JSON.stringify(like));
  }, [like]);

  // ✅ ADD TO CART
  const addData = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, count: item.count + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, count: 1 }]);
    }
  };

  // ✅ REMOVE FROM CART
  const removeData = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // ✅ INCREMENT
  const increment = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  // ✅ DECREMENT
  const decrement = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.count > 1
          ? { ...item, count: item.count - 1 }
          : item
      )
    );
  };

  // ✅ TOTAL PRICE
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.count,
    0
  );

  // ✅ LIKE TOGGLE
  const toggleLike = (product) => {
    const exist = like.find((item) => item.id === product.id);

    if (exist) {
      setLike(like.filter((item) => item.id !== product.id));
    } else {
      setLike([...like, product]);
    }
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        like,
        addData,
        removeData,
        increment,
        decrement,
        totalPrice,
        toggleLike,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
