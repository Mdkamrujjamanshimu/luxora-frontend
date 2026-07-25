"use client";
import { createContext, useContext, useEffect, useReducer } from "react";
import axios from "axios";
import reducer from "@/reducer/productReducer";

const AppContext = createContext();

const API = "https://dummyjson.com/products";

const initialState = {
  isLoading: true,
  isError: false,
  products: [],
  filteredProducts: [],
  categories: [],
  filteredProductsByCategory: [],
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getProducts = async (url) => {
    dispatch({ type: "SET_LOADING" });

    try {
      const res = await axios.get(url);

      dispatch({ type: "SET_API_DATA", payload: res.data.products });
    } catch (error) {
      dispatch({ type: "API_ERROR" });
    }
  };

  useEffect(() => {
    getProducts(API);
  }, []);

  return (
    <AppContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

//!! Custom Hook
const useProductContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider, useProductContext };
