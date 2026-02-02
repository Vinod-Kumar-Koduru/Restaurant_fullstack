# Eatoes Intern Assessment Reference Guide: Restaurant Admin Dashboard

This document provides a structured, beginner-friendly roadmap for completing the Eatoes Intern Technical Assessment. It breaks down the requirements into logical milestones, explaining the "why" and "how" behind each technical choice.

## 1. Objective

The goal is to build a full-stack **Restaurant Admin Dashboard** that allows owners to manage their menu (CRUD operations), track inventory (availability toggles), and manage incoming customer orders. This project demonstrates proficiency in the MERN stack (MongoDB, Express, React, Node.js), API design, and modern frontend patterns.

## 2. Technical Requirements

To complete this project, you will need the following tools installed and configured:

- **Runtime:** [Node.js](https://nodejs.org/) (v18 or higher).
- **Database:** [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Free Tier account).
- **Package Manager:** `npm` (comes with Node) or `yarn`.
- **API Testing:** [Postman](https://www.postman.com/) or the VS Code "REST Client" extension.
- **Deployment:** Accounts on [Render](https://render.com/) (Backend) and [Netlify](https://www.netlify.com/) (Frontend).
- **Key Libraries:** `express`, `mongoose`, `cors`, `dotenv` (Backend) and `react`, `axios`, `lucide-react`, `tailwind-css` (Frontend).

## 3. Step-by-Step Instructions

### Step 1: Project Initialization & Environment Setup

1. **Folder Structure:** Create a root folder and split it into `client` and `server`.
2. **Server Setup:** Run `npm init -y` inside the `server` folder. Install dependencies: `npm install express mongoose dotenv cors`.
3. **Client Setup:** Run `npx create-react-app client` or use Vite for a faster setup.
4. **Git:** Initialize a repository (`git init`) to track your progress.

### Step 2: Database Schema & Connection

1. Define the **MenuItem** and **Order** schemas using Mongoose.
2. **Indexing:** Ensure the `name` field in MenuItems has a text index to support the search requirement.
3. **Connection:** Use `mongoose.connect()` inside your server entry file using an environment variable for the URI.

### Step 3: Backend API Development

1. **Routes:** Create separate route files for `/api/menu` and `/api/orders`.
2. **Menu Logic:** Implement GET (with filters), POST (with validation), PUT (update), and DELETE.
3. **Search Endpoint:** Use `$or` and `$regex` or MongoDB text search for the `search?q=` endpoint.
4. **Order Logic:** Implement GET (with pagination) and PATCH for status updates.

### Step 4: Frontend Component Architecture

1. **State Management:** Use `useState` for local component data and `Context API` if you want to share menu data globally.
2. **Custom Hooks:** Create `useDebounce` to handle search input and `useFetch` for API calls.
3. **UI Layout:** Use Tailwind CSS to create a responsive Sidebar and Main Content area.

### Step 5: Implementing Advanced Features

1. **Debouncing:** Attach the `useDebounce` hook to the search input. Only trigger the API call when the user stops typing.
2. **Optimistic UI:** When a user toggles "Availability", update the local React state immediately. If the backend request fails, use a `try-catch` block to revert the state and show a notification.
3. **Aggregation:** Create a specific route `/api/analytics/top-sellers` using `.aggregate()` to find the top 5 items.

### Step 6: Deployment

1. **Atlas:** Setup your Cluster and whitelist `0.0.0.0/0`.
2. **Backend:** Deploy the `server` folder to Render. Add your `MONGODB_URI` in the Render Dashboard environment settings.
3. **Frontend:** Deploy the `client` folder to Netlify. Set the `REACT_APP_API_URL` to your Render URL.

## 4. Project Structure

```
root/
├── server/
│   ├── config/             # DB Connection (db.js)
│   ├── models/             # Mongoose Schemas (MenuItem.js, Order.js)
│   ├── routes/             # API Endpoints (menuRoutes.js, orderRoutes.js)
│   ├── controllers/        # Logic for routes
│   ├── scripts/            # Seed script (seed.js)
│   ├── .env                # Environment variables (GITIGNORE THIS!)
│   └── server.js           # Entry point
└── client/
    ├── src/
    │   ├── components/     # UI Parts (Navbar, MenuCard, OrderRow)
    │   ├── hooks/          # Custom Hooks (useDebounce.js, useFetch.js)
    │   ├── context/        # Global State (MenuContext.js)
    │   ├── pages/          # Full views (MenuManagement.jsx, Dashboard.jsx)
    │   └── App.js          # Routing & Main Layout
    └── public/
```

## 5. Example Codes

### A. Mongoose Schema (Backend)

_This demonstrates how to use `enum` and `timestamps`._

```
const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  category: {
    type: String,
    enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage'],
    required: true
  },
  price: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

// Create a text index for searching name and ingredients
menuItemSchema.index({ name: 'text', ingredients: 'text' });

```

### B. Custom Hook: `useDebounce` (Frontend)

_Crucial for the technical challenge._

```
import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler); // Cleanup if user types again
  }, [value, delay]);

  return debouncedValue;
}

```

### C. Optimistic UI Toggle (Frontend)

_Updating state before the API responds._

```
const toggleAvailability = async (id, currentStatus) => {
  // 1. Update UI Optimistically
  const updatedMenu = menu.map(item =>
    item._id === id ? { ...item, isAvailable: !currentStatus } : item
  );
  setMenu(updatedMenu);

  try {
    await axios.patch(`/api/menu/${id}/availability`);
  } catch (err) {
    // 2. Rollback if API fails
    setMenu(previousMenuState);
    showToastError("Failed to update status. Reverting changes...");
  }
};

```

### D. MongoDB Aggregation (Backend Challenge)

_Finding top sellers._

```
const getTopSellers = async () => {
  return await Order.aggregate([
    { $unwind: "$items" },
    { $group: {
        _id: "$items.menuItem",
        totalQty: { $sum: "$items.quantity" }
    }},
    { $lookup: {
        from: "menuitems",
        localField: "_id",
        foreignField: "_id",
        as: "details"
    }},
    { $sort: { totalQty: -1 } },
    { $limit: 5 }
  ]);
};

```

**Note:** Remember to handle CORS in your Express app to allow your Netlify URL to communicate with your Render server!
