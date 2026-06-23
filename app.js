if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const {MongoStore} = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const cookieParser = require("cookie-parser");
const path = require("path");

const expressError = require("./utils/expressError.js");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const User = require("./models/user.js");

app.set("view engine", "ejs");
app.engine("ejs", ejsMate);
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.use(cookieParser());
 

// Listening to requests at port 8080.
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}!`);
})

app.get("/", (req, res) => {
    res.redirect("/listings");
});

// Connecting to MongoDB database named "wanderlust" at localhost.
const dbUrl = process.env.ATLASDB_URL;

async function main(){
    await mongoose.connect(dbUrl);
}

main().then((res) => {
    console.log("Connected to MongoDB!");
})
.catch((err) => {
    console.log("Error connecting to MongoDB: ", err);
})


const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET
    },
    touchAfter: 24 * 3600 
})

store.on("error", () => {
    console.log("Error in Mongo Session Store.");
})

// Configures and initializes session management for the application.
const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
}


/* 🌻 Note:
- Passport does not keep users logged in by itself. 
Passport uses Express Sessions, and Express Sessions use Cookies.
- Express-session stores session data on the server and
session id in a browser cookie.
- Future requests send the session id cookie, allowing
Passport to automatically identify the logged-in user.
*/
app.use(session(sessionOptions));
app.use(flash());

// passport.initialize() initializes Passport.
app.use(passport.initialize());

// passport.session() connects Passport with Express sessions.
app.use(passport.session());

// Local Strategy is used for username/password authentication.
passport.use(new localStrategy(User.authenticate()));

// serializeUser() stores the user's id in the session after login.
passport.serializeUser(User.serializeUser());

// deserializeUser() retrieves the user from the id stored
// in the session and attaches it to req.user.
passport.deserializeUser(User.deserializeUser());


// Middleware that retrieves flash messages from the session
// and makes them available to all rendered views.
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})


// Listings Route:
app.use("/listings", listingRouter);
// Reviews Route:
app.use("/listings/:id/reviews", reviewRouter);
// Users Route:
app.use("/", userRouter);


// 🚨 Custom middleware used to handle application errors.
app.use((err, req, res, next) => {
    let {status = 500, message} = err;
    res.status(status).render("error.ejs", {message})
    // res.status(status).send(message);
})
 