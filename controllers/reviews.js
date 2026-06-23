const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.postReview = async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = await Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await listing.save();
    await newReview.save();
    req.flash("success", "Review added successfully!");
    res.redirect(`/listings/${req.params.id}`);
}


/* Deleting a Review:
- A DELETE request is sent using the review id.
- First, the review document is deleted from the Reviews collection.
- Then, the corresponding review _id is removed from the
reviews array of the related Listing document. */
module.exports.deleteReview = async (req, res) => {
    let {id, reviewId} = req.params;
    
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review deleted successfully!");
    res.redirect(`/listings/${id}`);
}