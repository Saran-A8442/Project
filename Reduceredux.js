export const initialState = {
  cart: {
    dell: [],
    hp: [],
    lenovo: [],
  },
};
function Reducerredux(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        cart: {
          ...state.cart,
          [action.product]: [...state.cart[action.product], action.product],
        },
      };
    case "DECREMENT":
      return {
        ...state,
        cart: {
          ...state.cart,
          [action.product]: state.cart[action.product].slice(0, -1),
        },
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
export default Reducerredux;
