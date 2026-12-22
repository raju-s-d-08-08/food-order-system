import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home.jsx";
import FoodOrder from "./components/FoodOrder.jsx";
import OrderList from "./components/OrderList.jsx";

import "./App.css";

function App() {

  const [orders, setOrders] = useState([]);

  return (
    <BrowserRouter>

      <div className="container">

        <nav>
          <h2>Food Order System</h2>

          <Link to="/">Home</Link>
          <Link to="/order">Food Order</Link>
          <Link to="/orders">Order List</Link>
        </nav>

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/order"
            element={
              <FoodOrder
                orders={orders}
                setOrders={setOrders}
              />
            }
          />

          <Route
            path="/orders"
            element={<OrderList orders={orders} />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;