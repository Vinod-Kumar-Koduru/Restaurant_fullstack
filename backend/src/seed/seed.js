import mongoose from "mongoose";
import dotenv from "dotenv";
import MenuItem from "../models/MenuItem.js";
import Order from "../models/Order.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedMenuItems = async () => {
  return await MenuItem.insertMany([
    {
      name: "Margherita Pizza",
      description: "Classic cheese pizza",
      category: "Main Course",
      price: 299,
      ingredients: ["Cheese", "Tomato", "Basil"],
      preparationTime: 15,
      imageUrl:
        "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
    },
    {
      name: "Veg Burger",
      category: "Main Course",
      price: 149,
      ingredients: ["Bun", "Patty", "Lettuce"],
      preparationTime: 10,
      imageUrl:
        "https://res.cloudinary.com/dl4viyuwh/image/upload/v1770032966/burger-recipe-1_azc6wm.webp",
    },
    {
      name: "French Fries",
      category: "Appetizer",
      price: 99,
      ingredients: ["Potato", "Salt"],
      preparationTime: 5,
      imageUrl:
        "https://res.cloudinary.com/dl4viyuwh/image/upload/v1770032966/savory-french-fries-cuisine-freshly-prepared-to-perfection-generative-ai-photo_n975yn.jpg",
    },
    {
      name: "Chocolate Brownie",
      category: "Dessert",
      price: 129,
      ingredients: ["Chocolate", "Flour"],
      preparationTime: 8,
      imageUrl:
        "https://res.cloudinary.com/dl4viyuwh/image/upload/v1770032966/images_nbnoxb.webp",
    },
    {
      name: "Cold Coffee",
      category: "Beverage",
      price: 119,
      ingredients: ["Milk", "Coffee"],
      preparationTime: 5,
      imageUrl:
        "https://res.cloudinary.com/dl4viyuwh/image/upload/v1770032968/1x1-cold-coffee-recipe_iawlvi.jpg",
    },
  ]);
};

const seedOrders = async (menuItems) => {
  return await Order.insertMany([
    {
      orderNumber: "ORD-1001",
      customerName: "Rahul",
      tableNumber: 4,
      status: "Pending",
      items: [
        {
          menuItem: menuItems[0]._id,
          quantity: 1,
          price: menuItems[0].price,
        },
      ],
      totalAmount: menuItems[0].price,
    },
    {
      orderNumber: "ORD-1002",
      customerName: "Anita",
      tableNumber: 2,
      status: "Preparing",
      items: [
        {
          menuItem: menuItems[1]._id,
          quantity: 2,
          price: menuItems[1].price,
        },
      ],
      totalAmount: menuItems[1].price * 2,
    },
  ]);
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("Clearing existing data...");
    await MenuItem.deleteMany();
    await Order.deleteMany();

    console.log("Seeding menu items...");
    const menuItems = await seedMenuItems();

    console.log("Seeding orders...");
    await seedOrders(menuItems);

    console.log("✅ Database seeded successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed", error);
    process.exit(1);
  }
};

seedDatabase();
