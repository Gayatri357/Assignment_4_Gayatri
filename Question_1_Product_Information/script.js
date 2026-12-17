// Assignment 4 - Question 1: Calculate product price
const unitPrice = 2500;

document.getElementById("calculateButton").addEventListener("click", function () {
    const quantityInput = document.getElementById("quantity");
    const quantity = Number(quantityInput.value);
    const total = document.getElementById("total");

    if (!Number.isInteger(quantity) || quantity < 1) {
        total.textContent = "Please enter a valid quantity (1 or more).";
        total.style.color = "red";
        return;
    }

    total.textContent = `Total Price: ₹${unitPrice * quantity}`;
    total.style.color = "green";
});
