const inventory = [
  { name: "Laptop", category: "Electronics", price: 1200, quantity: 5 },
  { name: "Headphones", category: "Electronics", price: 150, quantity: 20 },
  { name: "Keyboard", category: "Electronics", price: 50, quantity: 15 },
  { name: "Bananas", category: "Groceries", price: 1, quantity: 200 },
  { name: "Apples", category: "Groceries", price: 2, quantity: 150 },
  { name: "Desk Chair", category: "Furniture", price: 300, quantity: 8 },
  { name: "Table", category: "Furniture", price: 500, quantity: 4 },
  { name: "Pen", category: "Stationery", price: 2, quantity: 100 },
  { name: "Notebook", category: "Stationery", price: 5, quantity: 50 },
  { name: "Monitor", category: "Electronics", price: 400, quantity: 10 },
];

// 2.1
function addProduct(newProduct) {
  inventory.push(newProduct);
}

// 2.2
function getProductsByCategory(categoryName) {
  return inventory
    .filter((product) => product.category === categoryName)
    .sort((firstProduct, secondProduct) =>
      firstProduct.name.localeCompare(secondProduct.name),
    );
}

// 2.3
function calculateTotalInventoryValue() {
  return inventory.reduce((totalValue, product) => {
    return totalValue + product.price * product.quantity;
  }, 0);
}

// 2.4
function getTopThreeMostExpensiveProducts() {
  return [...inventory]
    .sort(
      (firstProduct, secondProduct) => secondProduct.price - firstProduct.price,
    )
    .slice(0, 3)
    .sort(
      (firstProduct, secondProduct) => firstProduct.price - secondProduct.price,
    );
}

// 2.5
function applyFivePercentDiscount() {
  return inventory.map((product) => {
    const discountedPrice = Number((product.price * 0.95).toFixed(2));

    return {
      ...product,
      price: discountedPrice,
    };
  });
}

console.log("Products in Electronics category:");
console.log(getProductsByCategory("Electronics"));

console.log("Total inventory value:");
console.log(calculateTotalInventoryValue());

console.log("Top 3 most expensive products:");
console.log(getTopThreeMostExpensiveProducts());

console.log("Inventory with 5% discount:");
console.log(applyFivePercentDiscount());
