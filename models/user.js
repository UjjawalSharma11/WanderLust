const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    }
})

// passport-local-mongoose plugin adds username, hash,
// salt and authentication helper methods to the User model.
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
