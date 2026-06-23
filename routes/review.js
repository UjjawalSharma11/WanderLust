const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// ☑️ Adding Review Model
// This POST route is triggered when the user submits the review form on the show page.
// It creates a new review document and associates it with the specific post/listing whose id is provided in the route parameter.
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.postReview));


// This DELETE route is triggered when the user clicks the delete button for a review.
// It removes the review document from the reviews collection and also deletes
// its reference from the corresponding listing's reviews array.
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.deleteReview));


module.exports = router;