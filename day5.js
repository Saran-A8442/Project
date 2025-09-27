/*import React from "react";*/
/*Array splicing
let arr=["apple","banana","cherry","date"];
arr.splice(2,0,"kiwi","mango");
console.log(arr);
//array slicing
let arr2=["apple","banana","cherry","date"];
let newArr=arr2.slice(1,3);
console.log(newArr);
//array shift
let arr1=[1,2,3,4,5];
arr1.shift();
console.log(arr1);
//array unshift
let arr4=[1,2,3,4,5];
arr4.unshift(0);
console.log(arr4);
//array pop
let arr3=[1,2,3,4,5];
arr3.pop();
console.log(arr3);
//array push
let arr5=[1,2,3,4,5];
arr5.push(6);
console.log(arr5);
//array calculation
let fruts=["apple","banana","cherry","date","fig","grape"];
let frutcost=[100,150,100,150,100,200];
let total=[];
for(let i=0;i<fruts.length;i++){
    <li key={i}>
  console.log(total.push("The frut"+fruts[i]+"costs"+frutcost[i]));
  </li>
}
*/
//react function based components tricks
/*import { useState } from "react";
const {count,setcount}=useState(0);
    return(
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setcount(count+1)}>Increase</button>
        <button onClick={()=>setcount(count-1)}>Decrease</button>
    </div>
    );
export default day5;
//react set timeout function
setTimeout(()=>{
    console.log("Hello,world!");
}
<button ></button>,3000);
//react set interval function
setInterval(()=>{   
    console.log("Hello,world!");
}
<button ></button>,3000);
//react clear interval function
const intervalId=setInterval(()=>{
    console.log("Hello,world!");
}
<button ></button>,3000);
clearInterval(intervalId);  
//react clear timeout function
const timeoutId=setTimeout(()=>{
    console.log("Hello,world!");
}
<button ></button>,3000);
clearTimeout(timeoutId);
//react useEffect function
import { useEffect } from "react";
useEffect(()=>{
    console.log("Component mounted");   
    return()=>{
        console.log("Component unmounted");
    };
},[]);
//react useEffect with dependency array
import { useEffect, useState } from "react";
const [count,setCount]=useState(0);
useEffect(()=>{
    console.log("Count changed:",count);
},[count]); 
return(
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <button onClick={()=>setCount(count-1)}>Decrease</button>
    </div>
);
import React from 'react';
import { useState } from 'react';

function State() {
  const [open, setOpen] = useState(1);

  function clickable() {
    setOpen(open + 1);
  }

  console.log("Hello without delay");
  const timer = setTimeout(() => {
    console.log("Hello with delay");
  }, 5000);
  console.log("Hello before timeout");

  function timeoutFunction() {
    clearTimeout(timer);
  }

  return (
    <>
      <h1>{open}</h1>
      <button onClick={clickable}>Open</button>
      <button onClick={timeoutFunction}>Cancel timeout</button>
    </>
  );
}

export default State;

import React from 'react';
import { useState } from 'react';

function State() {
  const [open, setOpen] = useState(1);

  function clickable() {
    setOpen(open + 1);
  }

  console.log("Hello without delay");
  const timer = setTimeout(() => {
    console.log("Hello with delay");
  }, 5000);
  console.log("Hello before timeout");

  function timeoutFunction() {
    clearTimeout(timer);
  }

  return (
    <>
      <h1>{open}</h1>
      <button onClick={clickable}>Open</button>
      <button onClick={timeoutFunction}>Cancel timeout</button>
    </>
  );
}

export default State;
import React from 'react';
import { useState } from 'react';



function State() {
    const [count, setCount] = useState(0)
    function clickable() {
        alert("Hello There")
        setCount(count+1)
}

  return (
    <>
        <h1>{count}</h1>
        <button onClick={clickable}>Open</button>
    </>
  );
}

export default State;*/
import {useEffect, useState, react} from "react";

const OTP = () => {
    const [count,setCount] = useState(0);

    useEffect(() => {
        console.log(`Count changed for count ${count}`);
    }, [count]);

    function alertmsg() {
        setCount(count+1);
        alert(`${count}`);
    }

    return (
        <>
            <button onClick={alertmsg}>Alert and count</button>
        </>
    );
}

export default OTP;
