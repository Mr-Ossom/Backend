// const http = require('http');// Way to import the http module in Node.js


// const handleAllRequests = (requestObject, responseObject) => {//this function runs when ever a request is made
//     console.log('Hi, my server received a request!');
//     // console.log(requestObject);
//     responseObject.write("this is a test response \n");
    
//     const url = requestObject.url;
//     if (url === '/') {
//         responseObject.write('Welcome to the homepage!');
//     } else if (url === '/login') {
//         responseObject.write('Welcome to the login page!');
//     } else { 
//         responseObject.write('Page not found!');
//     }
//     responseObject.end('\n Hello from the server!');

// }

// const server = http.createServer(handleAllRequests);// create a server using the http module

// server.listen(9000, "127.0.0.1", () => {console.log('Server is listening on port 3000');})
// //header comes with a content type and talks about the kind of request it accepts
// //method is the type of request, get, post, put, delete 

// const http = require('http');

// const handleAllRequests = (requestObject, responseObject) => {
    
//     const url = requestObject.url;
//     const method = requestObject.method;

//     // Only allow GET requests
//     if (method === 'GET') {

//         // Home Route
//         if (url === '/') {
//             responseObject.write(200, { 'Content-Type': 'text/plain' });
//             responseObject.end('Welcome to my server');
//         }

//         // About Route
//         else if (url === '/about') {
//             responseObject.write(200, { 'Content-Type': 'text/plain' });
//             responseObject.end('About us');
//         }

//         // Contact Route
//         else if (url === '/contact') {
//             responseObject.write(200, { 'Content-Type': 'text/plain' });
//             responseObject.end('Contact us');
//         }

//         // Time Route
//         else if (url === '/time') {
//             responseObject.write(200, { 'Content-Type': 'text/plain' });
//             const currentTime = new Date().toString();
//             responseObject.end(currentTime);
//         }

//         // API Route (JSON)
//         else if (url === '/api/student') {
//             responseObject.write(200, { 'Content-Type': 'application/json' });

//             const student = {
//                 name: "David Ossom",   // Put your name here
//                 course: "Node.js",
//                 week: 1
//             };

//             responseObject.end(JSON.stringify(student));
//         }

//         // 404 for unknown routes
//         else {
//             responseObject.write(404, { 'Content-Type': 'text/plain' });
//             responseObject.end('404 - Page Not Found');
//         }

//     } else {
//         // If method is not GET
//         responseObject.write(405, { 'Content-Type': 'text/plain' });
//         responseObject.end('Method Not Allowed');
//     }
// };

// const server = http.createServer(handleAllRequests);

// server.listen(9000, "127.0.0.1", () => {
//     console.log('Server is listening on http://127.0.0.1:9000');
// });

// const express = require('express');
// const server = express();

// // const handleAllRequests = (req, res) => {
// //     console.log('Hi, my server received a request!');
// //         const url = req.url;

// //          // Home Route
// //         if (url === '/') {
// //             res.send(200);
// //             res.end('Welcome to my server');
// //         }

// //         // About Route
// //         else if (url === '/about') {
// //             res.send(200);
// //             res.end('About us');
// //         }

// //         // Contact Route
// //         else if (url === '/contact') {
// //             res.send(200);
// //             res.end('Contact us');
// //         }

// //         // Time Route
// //         else if (url === '/time') {
// //             res.send(200);
// //             const currentTime = new Date().toString();
// //             res.end(currentTime);
// //         }

// //         // API Route (JSON)
// //         else if (url === '/api/student') {
// //             res.send(200, { 'Content-Type': 'application/json' });

// //             const student = {
// //                 name: "David Ossom",   // Put your name here
// //                 course: "Node.js",
// //                 week: 1
// //             };

// //             res.end(JSON.stringify(student));
// //         }

// //         // 404 for unknown routes
// //         else  {
// //             res.send(404);
// //             res.end('404 - Page Not Found');
// //         }
// //     } 

// server.get('/', (req, res) => {res.send('Welcome to my server')})

// server.get('/about', (req, res) => {res.send('About us')})
// server.put('/about', (req, res) => {res.send('About us updated')})

// server.use((req, res) => {res.status(404).send('404 - Page Not Found')})

// server.listen(9000, "127.0.0.1", () => {console.log('Server is listening on http://127.0.0.1:9000');})




// const express = require("express");
// const server = express();

// const PORT = 3000;

// // Home route
// server.get("/", (req, res) => {
//     res.send("Welcome to Express server");
// });

// // About route
// server.get("/about", (req, res) => {
//     res.send("About this application");
// });

// // Contact route
// server.get("/contact", (req, res) => {
//     res.send("Contact page");
// });

// // Products route (JSON)
// server.get("/products", (req, res) => {
//     const products = [
//         { id: 1, name: "Laptop", price: 1200 },
//         { id: 2, name: "Phone", price: 800 },
//         { id: 3, name: "Headphones", price: 150 }
//     ];

//     res.json(products);
// });

// // User API route
// server.get("/api/user", (req, res) => {
//     const user = {
//         id: 1,
//         name: "David",
//         email: "davidossom@gmail.com"
//     };

//     res.json(user);
// });

// // Start server
// server.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });

const express = require("express");
const server = express();
// require path
const path = require("path");
const PORT = 3000;

// create request handler
const homePage = (req, res) => {
    res.send("<h1>This is my Homepage</h1>")
}

const aboutPage = (req, res) => {
    res.send("<h1>This is my About Page</h1>")
}

const productsPage = (req, res) => {
    const products = [
        { name: "Laptop", price: 1200 },
        { name: "Phone", price: 800 },
        { name: "Headphones", price: 150 }
    ];
    res.json(products);
}


// create our middleware
const homePageMiddleware = (req, res, next) => {
    // res.send("<h1>This is the middleware response</h1>");
    console.log("The middleware is working");
    next(); // Call the next middleware or route handler
}

const aboutPageMiddleware = (req, res, next) => {
    console.log("The about page middleware is working");
    next();
}

const productsPageMiddleware = (req, res, next) => {
    console.log("The products page middleware is working");
    next();
}

// define routes
// server.get("/", homePageMiddleware, homePage);
server.get("/about", aboutPageMiddleware, aboutPage);
server.get("/products", productsPage, productsPageMiddleware);
server.use(express.static(path.join(__dirname, "public")))

server.listen(PORT, () => {
    console.log('Server is running');
});