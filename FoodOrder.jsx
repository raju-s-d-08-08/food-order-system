import React, { useState } from "react";

function FoodOrder({ orders, setOrders }) {

  const [customer, setCustomer] = useState("");
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [phone, setPhone] = useState("");

  const prices = {
    Pizza: 200,
    Burger: 100,
    Dosa: 60,
    "Fried Rice": 120,
    Sandwich: 80
  };

  function handleSubmit(e) {
    e.preventDefault();

    if (!customer || !food || !quantity || !phone) {
      alert("Please fill all fields");
      return;
    }

    const newOrder = {
      id: orders.length + 1,
      customer,
      food,
      quantity: Number(quantity),
      phone,
      total: prices[food] * Number(quantity)
    };

    setOrders([...orders, newOrder]);

    alert("Order placed successfully!");

    setCustomer("");
    setFood("");
    setQuantity("");
    setPhone("");
  }

  return (
    <div className="form-container">

      <h2>Food Order Form</h2>

      <form onSubmit={handleSubmit}>

        <label>Customer Name:</label>
        <input
          type="text"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Enter customer name"
        />

        <label>Food Item:</label>
        <select
          value={food}
          onChange={(e) => setFood(e.target.value)}
        >
          <option value="">Select Food</option>
          <option value="Pizza">Pizza - ₹200</option>
          <option value="Burger">Burger - ₹100</option>
          <option value="Dosa">Dosa - ₹60</option>
          <option value="Fried Rice">Fried Rice - ₹120</option>
          <option value="Sandwich">Sandwich - ₹80</option>
        </select>

        <label>Quantity:</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity"
        />

        <label>Contact Number:</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter contact number"
        />

        <button type="submit">Place Order</button>

      </form>

    </div>
  );
}

export default FoodOrder;