import React from "react";
import { useSelector, useDispatch } from "react-redux";
const products = ["dell", "hp", "lenovo"];
const ChildrenForRedux = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>CHILDREN FOR REDUX</h1>
      {products.map((product) => (
        <div>
          <h2>{product.toUpperCase()}</h2>
          <button onClick={() => dispatch({ type: "INCREMENT", product })}>
          + Add
          </button>
          <button onClick={() => dispatch({ type: "DECREMENT", product })}>
            - Remove
          </button>
          <p>
            {cart[product].length > 0
              ? cart[product].join(", ")
              : ""}
          </p>
        </div>
      ))}
      <button onClick={() => dispatch({ type: "RESET" })}>Reset Cart</button>
    </div>
  );
};

export default ChildrenForRedux;
