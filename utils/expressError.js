/* 
Custom Error Class:
- We can create our own error class by extending the built-in Error class.
- This gives us the flexibility to attach additional properties such as status code and custom error messages.
- The custom error class is responsible for creating error objects according to our application's requirements.

Error Handling Middleware:
- Creating an error object alone is not enough; it must be handled properly.
- Express error-handling middleware (err, req, res, next) automatically receives any error passed using next(err) or thrown inside middleware/routes.
- This middleware extracts information such as status and message from the error object and sends an appropriate response to the client.
- In short, the custom error class creates the error object, while the error-handling middleware processes that error object and generates the final response.
*/


class expressError extends Error {
    constructor(status, message){
        super(message);
        this.status = status;
        this.message = message;
    }
}

module.exports = expressError;

