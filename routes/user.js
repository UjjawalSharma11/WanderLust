const express = require("express");
const router = express.Router();
const passport = require("passport");

const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {saveRedirectUrl} = require("../middleware.js");
const userController = require("../controllers/users.js");

/* Handles the GET request for the /signup route.
It renders the signup form, which submits user data
to the POST /signup route upon form submission. */
router.get("/signup", userController.renderSignupForm);

/* Handles the POST request for the /signup route.
It creates a new user document and stores it in the
Users collection. On successful registration, a flash
message is generated and the user is redirected accordingly. */
router.post("/signup", wrapAsync(userController.signup));


// Handles the GET request for the /login route.
// It renders the login form, which submits user credentials
// to the POST /login route for authentication.
router.get("/login", userController.renderLoginForm);

/* Handles the POST request for user login.
- passport.authenticate("local") verifies the credentials.
- On failure, the user is redirected to /login with a flash message.
- On success, a success flash message is generated and the user
  is redirected to /listings.
*/
router.post(
    "/login", 
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),
    userController.login
)


/* Handles user logout using Passport's built-in logout function.
- On successful logout, the user's session is terminated.
- If an error occurs during logout, next(err) forwards
the error to the error-handling middleware.
*/
router.get("/logout", userController.logout);


module.exports = router;