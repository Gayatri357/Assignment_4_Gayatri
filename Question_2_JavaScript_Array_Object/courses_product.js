// Assignment 4 - Question 2: JavaScript Arrays and Objects

// Part A: Array of available courses
let courses = [
    "MERN Stack Development",
    "Web Development",
    "Database Management",
    "Cloud Computing"
];

console.log("Number of available courses:", courses.length);

// Add a new course
courses.push("Data Structures");

// Display updated array
console.log("Updated course list:", courses);

// Check whether MERN Stack Development is available
console.log(
    "MERN Stack Development available:",
    courses.includes("MERN Stack Development")
);

// Part B: Product object
let product = {
    name: "Wireless Mouse",
    price: 800,
    category: "Computer Accessories",
    stock: 25
};

// Display product name and price
console.log("Product Name:", product.name);
console.log("Product Price:", product.price);

// Update price
product.price = 750;

// Add brand property
product.brand = "Logitech";

// Display updated object
console.log("Updated Product:", product);
