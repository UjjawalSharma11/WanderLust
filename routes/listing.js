const express = require("express");
const router = express.Router();
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");


router.route("/")
// GET request on /listings route to fetch all the listings from the database and send them as response.
.get(wrapAsync(listingController.index))
// POST request on /listings route to create a new listing in the database using the data received from the form and then redirecting to the /listings page.
.post(isLoggedIn, upload.single("listing[image]"), validateListing, wrapAsync(listingController.createNewListing))


// GET request on /listings/new route to display the form for creating a new listing.
router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id")
// GET request on /listings/:id route to fetch a single listing by its ID and send it as response.
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing))
// DELETE request on /listings/:id route to delete a listing from the database and then redirecting to the /listings page.
.delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing))


// GET request on /listings/:id/edit route to fetch the edit form and send it to PUT request on /listings/:id route 
// to update the listing in the database using the data received from the form and then redirecting to the /listings page.
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;