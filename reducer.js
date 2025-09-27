export const initialState = { cart: [] };

export function reducer(state, action) {
    switch (action.type) {
        case "ADD":
            const existingItemIndex = state.cart.findIndex(item => item.id === action.product.id);
            
            if (existingItemIndex >= 0) {
                const updatedCart = [...state.cart];
                updatedCart[existingItemIndex] = {
                    ...updatedCart[existingItemIndex],
                    quantity: updatedCart[existingItemIndex].quantity + 1
                };
                return { ...state, cart: updatedCart };
            } else {
                const newItem = { ...action.product, quantity: 1 };
                return { ...state, cart: [...state.cart, newItem] };
            }
            
        case "REMOVE":
            const itemIndex = state.cart.findIndex(item => item.id === action.id);
            if (itemIndex >= 0) {
                const updatedCart = [...state.cart];
                if (updatedCart[itemIndex].quantity > 1) {
                    updatedCart[itemIndex] = {
                        ...updatedCart[itemIndex],
                        quantity: updatedCart[itemIndex].quantity - 1
                    };
                } else {
                    updatedCart.splice(itemIndex, 1);
                }
                return { ...state, cart: updatedCart };
            }
            return state;

        case "REMOVE_ALL":
            return { 
                ...state,
                cart: state.cart.filter((item) => item.id !== action.id) 
            };

        case "CLEAR":
            return { 
                ...state,
                cart: [] 
            };

        default:
            return state;
    }
}