const express = require("express");
const path = require("path");

const server = express();
const PORT = 3000;

// Middleware to parse form data
server.use(express.urlencoded({ extended: true }));

// Static files (CSS, images, etc.)
server.use(express.static(path.join(__dirname, "public")));

//Middlewares
const homePageMiddleware = (req, res, next) => {
  console.log("Home page middleware is working perfectly");
  next();
};

const aboutPageMiddleware = (req, res, next) => {
  console.log("About page middleware is working perfectly");
  next();
};

const productsPageMiddleware = (req, res, next) => {
  console.log("Products page middleware is working perfectly");
  next();
};

//controllers
const homePage = (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
};

const aboutPage = (req, res) => {
  res.sendFile(path.join(__dirname, "public", "about.html"));
};

const productsPage = (req, res) => {
  res.json([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" }
  ]);
};

//Routing to pages
server.get("/", homePageMiddleware, homePage);

server.get("/about", aboutPageMiddleware, aboutPage);

server.get("/products", productsPageMiddleware, productsPage);

// Form handler
server.post("/submit", (req, res) => {
  const { name, email, message } = req.body;

  console.log(name, email, message);

  res.send(`
    <h1>Thanks ${name}!</h1>
    <p>Your message has been received.</p>
    <a href="/">Go Home</a>
  `);
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});