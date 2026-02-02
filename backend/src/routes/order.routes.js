// routes/order.routes.js

import express from "express";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus
} from "../controllers/order.controller.js";

const router = express.Router();

/**
 * @route   GET /api/orders
 * @desc    Get all orders (pagination + status filter)
 */
router.get("/", getOrders);

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order with populated menu items
 */
router.get("/:id", getOrderById);

/**
 * @route   POST /api/orders
 * @desc    Create new order
 */
router.post("/", createOrder);

/**
 * @route   PATCH /api/orders/:id/status
 * @desc    Update order status
 */
router.patch("/:id/status", updateOrderStatus);

export default router;
