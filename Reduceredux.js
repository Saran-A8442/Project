export const initialState = {
  cart: {},
  totalItems: 0,
  totalCost: 0
};

function Reducerredux(state = initialState, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      const product = action.product;
      const currentQuantity = state.cart[product.id]?.quantity || 0;
      
      return {
        ...state,
        cart: {
          ...state.cart,
          [product.id]: {
            ...product,
            quantity: currentQuantity + 1
          }
        },
        totalItems: state.totalItems + 1,
        totalCost: state.totalCost + product.price
      };
    
    case "REMOVE_FROM_CART":
      const productToRemove = state.cart[action.productId];
      if (!productToRemove) return state;
      
      const newCart = { ...state.cart };
      const removedQuantity = newCart[action.productId].quantity;
      const removedCost = newCart[action.productId].price * removedQuantity;
      
      delete newCart[action.productId];
      
      return {
        ...state,
        cart: newCart,
        totalItems: state.totalItems - removedQuantity,
        totalCost: state.totalCost - removedCost
      };
    
    case "RESET_CART":
      return initialState;
    
    default:
      return state;
  }
}

export default Reducerredux;