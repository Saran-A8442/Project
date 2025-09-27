
/*
import React, { useState, useEffect } from "react";
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`Count changed! New value: ${count}`);
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}
  //with array of fruits without dependency
import React, { useState, useEffect } from "react";

function FruitCounter() {
  const fruits = [
    "Apple", "Banana", "Orange", "Mango", "Grapes", "Pineapple",
    "Strawberry", "Blueberry", "Watermelon", "Papaya", "Peach", "Pear",
    "Plum", "Cherry", "Kiwi", "Dragonfruit", "Guava", "Lychee",
    "Apricot", "Fig", "Raspberry", "Blackberry", "Coconut", "Pomegranate",
    "Jackfruit", "Passionfruit", "Mulberry", "Tangerine", "Dates", "Starfruit"
  ];

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= fruits.length) {
      setCount(0);
    }
  }, [count, fruits.length]);

  return (
    <div>
      <h2>Fruit #{count + 1}: {fruits[count]}</h2>
      <button onClick={() => setCount(count + 1)}>Next Fruit</button>
      <button onClick={() => setCount(count - 1 >= 0 ? count - 1 : fruits.length - 1)}>
        Previous Fruit
      </button>
    </div>
  );
}

export default FruitCounter;
*/
import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`The count is now: ${count}`);
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}

export default Counter;
