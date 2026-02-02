import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
// Orders dashboard: lists recent orders and allows status updates
import OrderRow from '../components/OrderRow';
import Loader from '../components/Loader';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    const res = await axios.get('/orders');
    setOrders(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await axios.patch(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  if (loading) return <Loader />;

  return (
    <>
      <h2>Orders Dashboard</h2>
      {orders.map((order) => (
        <OrderRow key={order._id} order={order} onStatusChange={updateStatus} />
      ))}
    </>
  );
};

export default Orders;
