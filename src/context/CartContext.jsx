"use client";
import { createContext, useContext, useEffect, useReducer } from "react";
import reducer from "@/reducer/cartReducer.jsx";

const CartContext = createContext();

const getLocalCartData = () => {
  if (typeof window !== "undefined") {
    const localCart = localStorage.getItem("cart");
    if (localCart) {
      return JSON.parse(localCart);
    }
  }
  return [];
};

const initialState = {
  cart: getLocalCartData(),
  total_item: 0,
  total_price: 0,
  discounted_price: 0,
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addToCart = (id, product, amount) => {
    dispatch({ type: "ADD_TO_CART", payload: { id, product, amount } });
  };

  const removeItem = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const increment = (id) => {
    dispatch({ type: "INCREMENT", payload: id });
  };

  const decrement = (id) => {
    dispatch({ type: "DECREMENT", payload: id });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const setItemAmount = (id, amount) => {
    dispatch({ type: "SET_ITEM_AMOUNT", payload: { id, amount } });
  };

  //!   SAVE CART DATA TO LOCALSTORAGE
  useEffect(() => {
    dispatch({ type: "CART_TOTAL_ITEM" });
    dispatch({ type: "CART_TOTAL_PRICE" });

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("cart", JSON.stringify(state.cart || []));
      } catch (error) {
        console.warn("Unable to save cart to localStorage.", error);
      }
    }
  }, [state.cart]);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addToCart,
        removeItem,
        increment,
        decrement,
        clearCart,
        setItemAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

const useCartContext = () => {
  return useContext(CartContext);
};

export { CartProvider, useCartContext };
