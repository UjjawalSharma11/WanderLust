const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require("../models/listing.js");
const mbxGeocoding = require(
    "@mapbox/mapbox-sdk/services/geocoding"
);

const mapToken = process.env.MAP_TOKEN;
console.log("MAP TOKEN =", process.env.MAP_TOKEN);
const geocodingClient = mbxGeocoding({
    accessToken: mapToken
});

async function main(){
    await mongoose.connect(process.env.ATLASDB_URL);
}

main().then((res) => {
    console.log("Connected to MongoDB!");
})
.catch((err) => {
    console.log("Error connecting to MongoDB: ", err);
})


const initDB = async () => {
    await Listing.deleteMany({}); // Clear existing data

    for(let obj of initData.data){
        let response = await geocodingClient
        .forwardGeocode({
            query: `${obj.location}, ${obj.country}`,
            limit: 1
        })
        .send();

        obj.owner = "6a3aa55cfbd18d25eb73cc2e";

        obj.geometry = response.body.features[0].geometry;
    }

    // Insert new data from data.js
    await Listing.insertMany(initData.data);
    console.log("Database initialized with sample data!");
}

initDB();