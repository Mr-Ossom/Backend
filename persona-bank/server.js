// ============================================
// SERVER.JS - THE HEART OF OUR APPLICATION
// ============================================

// STEP 1: Import the tools we need
const express = require("express"); // Express helps us create a web server easily
const bodyParser = require("body-parser"); // Body-parser reads JSON data from requests
const bankRoutes = require("./routes/bankRoutes"); // Import our bank routes

// STEP 2: Create the express application
const app = express(); // This "app" is our server

// STEP 3: Add middleware (things that run before routes)

// Middleware 1: Convert incoming JSON into JavaScript objects
app.use(bodyParser.json());
// What this does: When client sends {"name": "GCB"},
// this converts it so we can use it as req.body.name

// Middleware 2: CORS - Allow frontend to talk to backend
app.use((req, res, next) => {
  // Allow any website to access this API
  res.header("Access-Control-Allow-Origin", "*");

  // Allow these HTTP methods
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");

  // Allow these headers in requests
  res.header("Access-Control-Allow-Headers", "Content-Type");

  // Continue to the next middleware or route
  next();
});

// STEP 4: Connect our routes
// Any URL starting with /banks will be handled by bankRoutes.js
app.use("/banks", bankRoutes);

// STEP 5: Start the server
const PORT = 3000; // Port number where server will listen

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`🏦 Bank API is ready at http://localhost:${PORT}/banks`);
});

// ============================================
// WHAT HAPPENS WHEN YOU RUN THIS FILE?
// ============================================
// 1. Express server starts
// 2. Middleware gets set up
// 3. Routes get connected
// 4. Server listens on port 3000
// 5. Terminal shows "Server is running..."
// ============================================