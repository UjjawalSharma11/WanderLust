/*
wrapAsync is a higher-order function that avoids writing try-catch blocks for every async route. 
It takes an async route handler and returns a middleware function. 
If the async operation succeeds, execution continues normally. 
If an error occurs, it is automatically forwarded to Express error-handling middleware using next(err).
*/


function wrapAsync(fn){
    return function(req, res, next){
        fn(req, res, next).catch((err) => next(err));
    }
}

module.exports = wrapAsync;