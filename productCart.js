import React from "react";

export default function ProductCart({ state, dispatch }) {
    const products = [
        { id: 2, name: "Dairy Milk", price: 10 },
        { id: 3, name: "Ferrero Rocher", price: 240 },
    ];

    return (
        <div>
            <h2>Products</h2>
            {products.map(pro => (
                <div key={pro.id} style={{ marginBottom: 8 }}>
                    {pro.name} - ${pro.price}
                    <button
                        onClick={() => dispatch({ type: "ADD", product: pro })}
                        style={{ marginLeft: 8 }}
                    >
                        ADD
                    </button>
                </div>
            ))}

            <h3>Cart preview</h3>
            {state.cart.map(item => (
                <div key={item.id}>
                    {item.name} - ${item.price} x {item.quantity}
                    <button onClick={() => dispatch({ type: "REMOVE", id: item.id })}>
                        Remove One
                    </button>
                    <button onClick={() => dispatch({ type: "REMOVE_ALL", id: item.id })}>
                        Remove All
                    </button>
                </div>
            ))}
        </div>
    );
}