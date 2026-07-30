const resolveImageUrl = (value) => {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  if (value && typeof value === "object") {
    return (
      value.url || value.src || value.thumbnail || "/images/placeholder.png"
    );
  }

  return "/images/placeholder.png";
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { id, product, amount } = action.payload;

      const imageUrl = resolveImageUrl(
        product?.images?.[0] || product?.thumbnail || product?.image,
      );

      //! Check if the product already exists in the cart
      let existingProduct = state.cart.find((item) => item.id === id);

      if (existingProduct) {
        //! If the product already exists, update the amount
        let updateCart = state.cart.map((item) => {
          if (item.id === id) {
            let newAmount = item.amount + amount;

            //! Check if the new amount exceeds the stock
            if (newAmount > product.stock) {
              newAmount = product.stock;
            }

            return {
              ...item,
              amount: newAmount,
            };
          } else {
            return item;
          }
        });
        return { ...state, cart: updateCart };
      } else {
        //! If the product does not exist, add it to the cart
        let newItem = {
          id: id,
          name: product.title,
          image: imageUrl,
          price: product.price,
          stock: product.stock,
          amount,
        };

        return {
          ...state,
          cart: [...state.cart, newItem],
        };
      }
    }

    case "REMOVE_ITEM": {
      let updatedCart = state.cart.filter(
        (curElem) => curElem.id !== action.payload,
      );
      return {
        ...state,
        cart: updatedCart,
      };
    }

    case "INCREMENT": {
      let updatedCart = state.cart.map((curElem) => {
        if (curElem.id === action.payload) {
          let newAmount = curElem.amount + 1;
          if (newAmount > curElem.stock) {
            newAmount = curElem.stock;
          }
          return {
            ...curElem,
            amount: newAmount,
          };
        }
        return curElem;
      });
      return {
        ...state,
        cart: updatedCart,
      };
    }

    case "DECREMENT": {
      let updatedCart = state.cart.map((curElem) => {
        if (curElem.id === action.payload) {
          let newAmount = curElem.amount - 1;
          if (newAmount < 1) {
            newAmount = 1;
          }
          return { ...curElem, amount: newAmount };
        }
        return curElem;
      });
      return {
        ...state,
        cart: updatedCart,
      };
    }

    case "SET_ITEM_AMOUNT": {
      const { id, amount } = action.payload;
      let updatedCart = state.cart.map((curElem) => {
        if (curElem.id === id) {
          let newAmount = amount;
          if (newAmount < 1) newAmount = 1;
          if (curElem.stock && newAmount > curElem.stock)
            newAmount = curElem.stock;
          return { ...curElem, amount: newAmount };
        }
        return curElem;
      });
      return { ...state, cart: updatedCart };
    }

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    //!  CART TOTAL ITEM
    case "CART_TOTAL_ITEM": {
      let total_item = state.cart.reduce(
        (acc, curElem) => acc + curElem.amount,
        0,
      );
      return {
        ...state,
        total_item,
      };
    }

    case "CART_TOTAL_PRICE": {
      let total_price = state.cart.reduce(
        (acc, curElem) => acc + curElem.price * curElem.amount,
        0,
      );
      return {
        ...state,
        total_price,
      };
    }

    default:
      return state;
  }
};

export default cartReducer;
