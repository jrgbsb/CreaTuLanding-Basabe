import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const initialState = { items: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload;
      const exists = state.items.find(i => i.id === item.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === item.id ? { ...i, cantidad: i.cantidad + item.cantidad } : i
          ),
        };
      }
      return { ...state, items: [...state.items, item] };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case "CLEAR_CART":
      return initialState;
    case "UPDATE_QTY":
      return {
        ...state,
        items: state.items.map(i => (i.id === action.payload.id ? { ...i, cantidad: action.payload.cantidad } : i)),
      };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item) => dispatch({ type: "ADD_ITEM", payload: item });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  const updateQty = (id, cantidad) => dispatch({ type: "UPDATE_QTY", payload: { id, cantidad } });

  const totalItems = state.items.reduce((s, i) => s + i.cantidad, 0);
  const subtotal = state.items.reduce((s, i) => s + i.cantidad * i.precio, 0);

  return (
    <CartContext.Provider value={{ cart: state, addItem, removeItem, clearCart, updateQty, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
