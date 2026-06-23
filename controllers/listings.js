const Listing = require("../models/listing.js")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });


// Index Route
module.exports.index = async (req, res) => {
    let data = await Listing.find({});
    res.render("listings/listings.ejs", {data});
};


// New Route
/* Text fields submitted through the form are available in
req.body and can be directly used while creating the document.

However, uploaded files are processed separately by Multer
and Cloudinary, so their details are available in req.file
and must be manually added to the document.

Similarly, the owner information is not submitted through
the form. It is obtained from the authenticated user
(req.user) and must also be explicitly assigned before saving.
*/
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.createNewListing = async (req, res, next) => {
    let response = await geocodingClient
    .forwardGeocode({
        query: `${req.body.listing.location}, ${req.body.listing.country}`,
        limit: 1
    })
    .send();
    
    let url = req.file.path;
    let filename = req.file.filename;

    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    newListing.geometry = response.body.features[0].geometry;

    await newListing.save();
    req.flash("success", "Listing created successfully!");
    res.redirect("/listings");
}


// Show Route
module.exports.showListing = async (req, res) => {
    let id = req.params.id;
    let data = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");

    res.render("listings/show.ejs", {data});
}


// Edit Route
module.exports.renderEditForm = async (req, res) => {
    let id = req.params.id;
    let listing = await Listing.findById(id);

    res.render("listings/edit.ejs", {listing});
}

module.exports.updateListing = async (req, res) => {
    let response = await geocodingClient
    .forwardGeocode({
        query: `${req.body.listing.location}, ${req.body.listing.country}`,
        limit: 1
    })
    .send();

    let id = req.params.id;
    let updatedListing = await Listing.findByIdAndUpdate(id, {...req.body.listing}, {new: true});
    updatedListing.geometry = response.body.features[0].geometry;
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        updatedListing.image = {url, filename};
    }
    
    await updatedListing.save();
    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
}


// Delete Route
module.exports.deleteListing = async (req, res) => {
    let id = req.params.id;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully!");
    res.redirect("/listings");
}