
const user = { name: "Ashwin", age: 25 };
const copyUser = { ...user };
console.log(copyUser);
const updatedUser = { ...user, age: 26, city: "Chennai" };
console.log(updatedUser); 