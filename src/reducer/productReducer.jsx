const productReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return {
        ...state,
        isLoading: true,
        isError: false,
      };

    case "API_ERROR":
      return {
        ...state,
        isLoading: false,
        isError: true,
      };

    case "SET_API_DATA": {
      const products = action.payload;

      const uniqueCategory = [
        "all",
        ...new Set(products.map((items) => items.category)),
      ];

      const categories = uniqueCategory.map((category) => {
        return {
          name: category,
          totalProducts: products.filter((item) => item.category === category)
            .length,
        };
      });

      const selectedCategory = state.selectedCategory || "all";
      const filteredData =
        selectedCategory === "all"
          ? products
          : products.filter((product) => product.category === selectedCategory);

      return {
        ...state,
        isLoading: false,
        isError: false,
        products,
        filteredProducts: filteredData,
        filteredProductsByCategory: filteredData,
        categories,
      };
    }

    case "FILTER_BY_CATEGORY": {
      const category = action.payload;
      let filteredData;
      if (category === "all") {
        filteredData = state.products;
      } else {
        filteredData = state.products.filter(
          (product) => product.category === category,
        );
      }
      return {
        ...state,
        isLoading: false,
        isError: false,
        selectedCategory: category,
        // filteredProducts: filteredData,
        filteredProductsByCategory: filteredData,
      };
    }

    default:
      return state;
  }
};
export default productReducer;
