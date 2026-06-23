/* ☑️ Validation
- Validation ensures that data submitted by the client follows the required rules and logical constraints.
- It helps prevent invalid, incomplete, or incorrect data from being stored in the database.
- Client-side validation (form validation) improves user experience,
but it is not fully secure because requests can be sent directly through API tools like Postman.
- Therefore, server-side validation is necessary to verify incoming data before processing or saving it.
*/

/* ☑️ Joi Package
- Joi is a powerful JavaScript library used for schema definition
and data validation.
- It helps validate incoming data on the server side by defining
validation rules in a structured schema.
- This ensures that request data follows the expected format
before being processed or stored.
*/
const joi = require("joi");

// Server side schema validation for Listing using JOI.
module.exports.listingSchema = joi.object({
    listing: joi.object({
        title: joi.string().required(),
        description: joi.string().required(),
        location: joi.string().required(),
        country: joi.string().required(),
        price: joi.number().required().min(0),
        image: joi.string().allow("", null),
    }).required()
});

// Server side schema validation for Review using JOI.
module.exports.reviewSchema = joi.object({
    review: joi.object({
        rating: joi.number().required().min(1).max(5),
        comment: joi.string().required()
    }).required()
})

