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

const http = require('http');

const handleAllRequests = (requestObject, responseObject) => {
    
    const url = requestObject.url;
    const method = requestObject.method;

    // Only allow GET requests
    if (method === 'GET') {

        // Home Route
        if (url === '/') {
            responseObject.write(200, { 'Content-Type': 'text/plain' });
            responseObject.end('Welcome to my server');
        }

        // About Route
        else if (url === '/about') {
            responseObject.write(200, { 'Content-Type': 'text/plain' });
            responseObject.end('About us');
        }

        // Contact Route
        else if (url === '/contact') {
            responseObject.write(200, { 'Content-Type': 'text/plain' });
            responseObject.end('Contact us');
        }

        // Time Route
        else if (url === '/time') {
            responseObject.write(200, { 'Content-Type': 'text/plain' });
            const currentTime = new Date().toString();
            responseObject.end(currentTime);
        }

        // API Route (JSON)
        else if (url === '/api/student') {
            responseObject.write(200, { 'Content-Type': 'application/json' });

            const student = {
                name: "David Ossom",   // Put your name here
                course: "Node.js",
                week: 1
            };

            responseObject.end(JSON.stringify(student));
        }

        // 404 for unknown routes
        else {
            responseObject.write(404, { 'Content-Type': 'text/plain' });
            responseObject.end('404 - Page Not Found');
        }

    } else {
        // If method is not GET
        responseObject.write(405, { 'Content-Type': 'text/plain' });
        responseObject.end('Method Not Allowed');
    }
};

const server = http.createServer(handleAllRequests);

server.listen(9000, "127.0.0.1", () => {
    console.log('Server is listening on http://127.0.0.1:9000');
});