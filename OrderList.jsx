import React from "react";

function OrderList({ orders }) {

  return (
    <div className="table-container">

      <h2>Food Order List</h2>

      <table>

        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer Name</th>
            <th>Food Item</th>
            <th>Quantity</th>
            <th>Contact Number</th>
            <th>Total Price</th>
          </tr>
        </thead>

        <tbody>

          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.food}</td>
              <td>{order.quantity}</td>
              <td>{order.phone}</td>
              <td>₹{order.total}</td>
            </tr>
          ))}

          {orders.length === 0 && (
            <tr>
              <td colSpan="6">No Orders Found</td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default OrderList;