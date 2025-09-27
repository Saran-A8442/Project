import React from "react";

export default function Cart({ state, dispatch }) {
    if (!dispatch) {
        return <div style={{ color: "red" }}>No dispatch passed to Cart — check App props</div>;
    }

    return (
        <div>
            <h2>Cart Total: ${state.cart.reduce((total, item) => total + item.price, 0)}</h2>
            <div style={{ marginTop: 12 }}>
                <button
                    type="button"                    
                    onClick={() => {
                        console.log("CLEAR click");
                        dispatch({ type: "CLEAR" });
                    }}
                    style={{ background: "blue", color: "white", padding: "8px 12px", border: "none", borderRadius: 4 }}
                    disabled={state.cart.length === 0} // Disable if cart is empty
                >
                    CLEAR CART ({state.cart.length} items)
                </button>
            </div>
        </div>
    );
}