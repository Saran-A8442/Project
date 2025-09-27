import React from "react";

function NEWproj() {
  let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div>
      {arr.map((num, index) => (
        <p key={index}>
          {num} is {num % 2 === 0 ? "even" : "odd"}
        </p>
      ))}
    </div>
  );
}

export default NEWproj;
