import React from "react";

const OrderRow = ({ order, onStatusChange }) => {
  return (
    <div className="order-row">
      <strong>{order.orderNumber}</strong>
      <span>{order.customerName}</span>
      <span>{order.status}</span>

      <select
        value={order.status}
        onChange={(e) => onStatusChange(order._id, e.target.value)}
      >
        <option>Pending</option>
        <option>Preparing</option>
        <option>Ready</option>
        <option>Delivered</option>
        <option>Cancelled</option>
      </select>
    </div>
  );
};

export default OrderRow;
