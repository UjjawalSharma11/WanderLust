const mongoose = require("mongoose");
const Review = require("./review.js");

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 10
    },
    description: {
        type: String
    },
    image: {
        url: String,
        filename: String
    },
    price: Number,
    location: String,
    country: String,

    /* DB Relationship
    - Listing and Review models are related by storing review _id
    references inside the reviews array of a Listing document.
    */
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        }
    ],

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    geometry: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
})


/* Deleting a Listing:
- When a listing is deleted, its associated reviews still remain
in the Reviews collection unless explicitly removed.
- To handle this, a Mongoose post middleware is used on
listing deletion.
- The middleware automatically finds all review ids associated
with that listing and deletes those review documents
from the Reviews collection. */
listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing) {
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;