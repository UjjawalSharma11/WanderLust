const cloudinary = require('cloudinary').v2;
const {CloudinaryStorage} = require('multer-storage-cloudinary');


/* cloudinary.config() is used to configure and authenticate
our application with the Cloudinary account by providing
the required credentials. */
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
})


/* multer-storage-cloudinary
→ Connects Multer directly to Cloudinary,
so uploaded files are stored on Cloudinary
instead of the local machine. */
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "wanderlust_DEV",
    allowedFormats: ["png", "jpg", "jpeg"]
  },
});


module.exports = {
    cloudinary,
    storage
}