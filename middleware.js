const Listing = require("./models/listing")
const Review = require("./models/review")
const {listingSchema, reviewSchema} = require("./schema.js");
const expressError = require("./utils/expressError.js");


// Server side schema validation function for Listing:
module.exports.validateListing = (req, res, next) => {
    if (!req.body || !req.body.listing) {
        throw new expressError(400, "Listing data is required");
    }

    let {error} = listingSchema.validate(req.body);

    if(error){
        let errMsg = error.details.map(el => el.message).join(", ");
        throw new expressError(400, errMsg);
    }
    else{
        next();
    }
}


// Server side schema validation function for Review:
module.exports.validateReview = (req, res, next) => {
    if (!req.body || !req.body.review) {
        throw new expressError(400, "Review data is required");
    }

    let {error} = reviewSchema.validate(req.body);

    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new expressError(400, errMsg);
    }
    else{
        next();
    }
}


/* isLoggedIn Middleware
- Checks whether the user is authenticated.
- If not, stores the originally requested URL in the session,
shows a flash message, and redirects the user to /login.
- If authenticated, allows the request to proceed.
*/
module.exports.isLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;

        req.flash("error", "You must be logged in first.")
        return res.redirect("/login");
    }

    next();
}


/* saveRedirectUrl Middleware
- Retrieves the stored redirect URL from the session.
- Makes it available through res.locals.
- Used to redirect the user back to the originally requested
page after successful login.
*/
module.exports.saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }

    next();
}


/* Owner Authorization Middleware
- Verifies whether the currently logged-in user is the owner
of the requested listing.
- If the user is not the owner, an error flash message is shown
and the user is redirected.
- If the user is the owner, access to the protected operation
is granted.
*/
module.exports.isOwner = async (req, res, next) => {
    let id = req.params.id;
    let listing = await Listing.findById(id);
    
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error", "You don't have permission to do that.");
        return res.redirect(`/listings/${id}`);
    }

    next();
}


/* Review Author Authorization Middleware
- Verifies whether the currently logged-in user is the
author of the requested review.
- If the user is not the author, an error flash message
is shown and the user is redirected.
- If the user is the author, the request is allowed
to proceed to the next middleware or route handler.
*/
module.exports.isReviewAuthor = async (req, res, next) => {
    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);

    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error", "You don't have permission to do that.");
        return res.redirect(`/listings/${id}`);
    }

    next();
}